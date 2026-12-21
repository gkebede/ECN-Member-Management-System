using API.DTOs;
using API.Services;
using Domain;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;

namespace API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AccountController : ControllerBase
    {
        private readonly UserManager<Member> _userManager;
        private readonly TokenService _tokenService;

        public AccountController(
            UserManager<Member> userManager,
            TokenService tokenService)
        {
            _userManager = userManager;
            _tokenService = tokenService;
        }

        [AllowAnonymous]
        [HttpPost("create")]
        public async Task<ActionResult<UserDto>> CreateMember(RegisterDto registerDto)
        {
            if (!ModelState.IsValid)
            {
                return ValidationProblem();
            }

            if (await _userManager.Users.AnyAsync(x => x.Email == registerDto.Email))
            {
                ModelState.AddModelError("email", "Email is already taken");
                return ValidationProblem();
            }

            if (await _userManager.Users.AnyAsync(x => x.UserName == registerDto.Username))
            {
                ModelState.AddModelError("username", "Username is already taken");
                return ValidationProblem();
            }

            var names = (registerDto.DisplayName ?? string.Empty).Split(' ', 2, StringSplitOptions.RemoveEmptyEntries);
            var firstName = names.Length > 0 ? names[0] : string.Empty;
            var lastName = names.Length > 1 ? names[1] : string.Empty;

            var user = new Member
            {
                FirstName = firstName,
                LastName = lastName,
                DisplayName = registerDto.DisplayName,
                Email = registerDto.Email,
                UserName = registerDto.Username
            };

            var result = await _userManager.CreateAsync(user, registerDto.Password);

            if (result.Succeeded)
            {
                return CreateUserObject(user);
            }

            foreach (var error in result.Errors)
            {
                ModelState.AddModelError(error.Code, error.Description);
            }

            return ValidationProblem();
        }

        [AllowAnonymous]
        [HttpPost("login")]
        public async Task<ActionResult<UserDto>> Login(LoginDto loginDto)
        {
            var email = loginDto.Email?.Trim();
            var username = loginDto.Username?.Trim();

            Member? user = null;

            if (!string.IsNullOrWhiteSpace(email))
            {
                user = await _userManager.FindByEmailAsync(email);
            }

            if (user == null && !string.IsNullOrWhiteSpace(username))
            {
                user = await _userManager.FindByNameAsync(username);
            }

            if (user == null)
            {
                return Unauthorized("Invalid username or password");
            }

            var passwordValid = await _userManager.CheckPasswordAsync(user, loginDto.Password);

            if (!passwordValid)
            {
                return Unauthorized("Invalid username or password");
            }

            return CreateUserObject(user);
        }

        [Authorize]
        [HttpGet("current")]
        public async Task<ActionResult<UserDto>> GetCurrentUser()
        {
            var email = User.FindFirstValue(ClaimTypes.Email);

            if (string.IsNullOrEmpty(email))
            {
                return Unauthorized();
            }

            var user = await _userManager.FindByEmailAsync(email);

            if (user == null)
            {
                return Unauthorized();
            }

            return CreateUserObject(user);
        }

        private UserDto CreateUserObject(Member user)
        {
            return new UserDto
            {
                DisplayName = user.DisplayName,
                Username = user.UserName,
                Token = _tokenService.CreateToken(user)
            };
        }
    }
}



namespace API.Controllers
{
    [ApiController]
    [Authorize]
    [Route("api/account")]
    public sealed class PasswordController(UserManager<Member> users, ILogger<PasswordController> logger) : ControllerBase
    {
        [HttpPost("change-password")]
        public async Task<IActionResult> ChangePassword(ChangePasswordRequest request)
        {
            var id = User.FindFirstValue(ClaimTypes.NameIdentifier);
            var user = id == null ? null : await users.FindByIdAsync(id);
            if (user == null) return Unauthorized();
            var result = await users.ChangePasswordAsync(user, request.CurrentPassword, request.NewPassword);
            if (!result.Succeeded) return IdentityErrors(result);
            logger.LogInformation("Password changed for member {MemberId}", user.Id);
            return NoContent();
        }

        [Authorize(Policy = "EcnAdministrator")]
        [HttpPost("reset-password")]
        public async Task<IActionResult> ResetPassword(ResetPasswordRequest request)
        {
            var id = User.FindFirstValue(ClaimTypes.NameIdentifier);
            var admin = id == null ? null : await users.FindByIdAsync(id);
            if (admin == null || !admin.IsAdmin) return Forbid();
            if (!await users.CheckPasswordAsync(admin, request.AdministratorPassword))
                return BadRequest(new { error = "Administrator password is incorrect." });

            var target = await users.FindByNameAsync(request.Username.Trim());
            if (target == null) return NotFound(new { error = "Member not found." });
            if (target.Id == admin.Id)
                return BadRequest(new { error = "Use Change Password for your own account." });

            var token = await users.GeneratePasswordResetTokenAsync(target);
            var result = await users.ResetPasswordAsync(target, token, request.NewPassword);
            if (!result.Succeeded) return IdentityErrors(result);
            logger.LogInformation("Administrator {AdministratorId} reset password for member {MemberId}", admin.Id, target.Id);
            return NoContent();
        }

        private IActionResult IdentityErrors(IdentityResult result)
        {
            foreach (var error in result.Errors)
                ModelState.AddModelError(error.Code, error.Description);
            return ValidationProblem(ModelState);
        }
    }

    public sealed class ChangePasswordRequest
    {
        [System.ComponentModel.DataAnnotations.Required, System.ComponentModel.DataAnnotations.StringLength(256)]
        public string CurrentPassword { get; init; } = string.Empty;
        [System.ComponentModel.DataAnnotations.Required, System.ComponentModel.DataAnnotations.StringLength(256)]
        public string NewPassword { get; init; } = string.Empty;
    }

    public sealed class ResetPasswordRequest
    {
        [System.ComponentModel.DataAnnotations.Required, System.ComponentModel.DataAnnotations.StringLength(256)]
        public string Username { get; init; } = string.Empty;
        [System.ComponentModel.DataAnnotations.Required, System.ComponentModel.DataAnnotations.StringLength(256)]
        public string AdministratorPassword { get; init; } = string.Empty;
        [System.ComponentModel.DataAnnotations.Required, System.ComponentModel.DataAnnotations.StringLength(256)]
        public string NewPassword { get; init; } = string.Empty;
    }
}
