import {
  AppBar,
  Box,
  Button,
  Container,
  CssBaseline,
  Toolbar,
  Typography,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Alert,
  MenuItem,
  IconButton,
  InputAdornment,
  Tooltip,
} from "@mui/material";

import { useState } from "react";
import type { FormEvent } from "react";
import apiConfig from "../src/api-config.json";
import { Diversity1, Add, Security, Visibility, VisibilityOff } from "@mui/icons-material";
import { Link as RouterLink, useNavigate, useLocation } from "react-router-dom";
import { observer } from "mobx-react-lite";
import { useStore } from "../src/app/stores/store";

const NavBar = observer(function NavBar() {
  const { userStore } = useStore();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    userStore.logout();
    navigate('/');
  };

  const navLinks = [
    { label: "Home", path: "/" },
    { label: "About", path: "/about" },
    { label: "Account", path: "/account" },
    { label: "Contact", path: "/contact" },
  ];

  return (
    <>
      <CssBaseline />
      <Box sx={{ flexGrow: 1 }}>
        <AppBar
          sx={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            width: "100%",
            maxWidth: "100vw",
            height: "4rem",
            backgroundImage:
              "linear-gradient(135deg, #182a73 0%, #218aae 69%, #20a7ac 89%)",
            boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
            zIndex: 10,
            overflowX: "hidden",
          }}
        >
          <Container 
            maxWidth="xl"
            sx={{
              width: "100%",
              maxWidth: "100%",
              margin: "0 auto",
              overflowX: "hidden",
            }}
          >
            <Toolbar
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                height: "100%",
                gap: 2,
              }}
            >
              {/* Logo/Title */}
              <Box
                component={RouterLink}
                to="/"
                sx={{
                  display: "flex",
                  alignItems: "center",
                  textDecoration: "none",
                  color: "white",
                  "&:hover": {
                    opacity: 0.9,
                  },
                  transition: "opacity 0.3s ease",
                }}
              >
                <Diversity1 sx={{ fontSize: "2rem", mr: 1 }} />
                <Typography
                  variant="h5"
                  sx={{
                    fontWeight: 700,
                    fontSize: { xs: "1.2rem", sm: "1.5rem", md: "1.75rem" },
                  }}
                >
                  ECN Network
                </Typography>
              </Box>

              {/* Navigation Links */}
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: { xs: 1, sm: 2 },
                  flexWrap: "wrap",
                }}
              >
                {navLinks.map((link) => (
                  <Button
                    key={link.path}
                    component={RouterLink}
                    to={link.path}
                    sx={{
                      color: "white",
                      textTransform: "none",
                      fontSize: { xs: "0.875rem", sm: "1rem" },
                      fontWeight: location.pathname === link.path ? 700 : 500,
                      px: 2,
                      py: 1,
                      borderRadius: 2,
                      "&:hover": {
                        backgroundColor: "rgba(255, 255, 255, 0.1)",
                        transform: "translateY(-2px)",
                      },
                      transition: "all 0.3s ease",
                      ...(location.pathname === link.path && {
                        backgroundColor: "rgba(255, 255, 255, 0.15)",
                      }),
                    }}
                  >
                    {link.label}
                  </Button>
                ))}

                {userStore.isLoggedIn && (
                  <Button
                    component={RouterLink}
                    to="/memberList"
                    sx={{
                      color: "white",
                      textTransform: "none",
                      fontSize: { xs: "0.875rem", sm: "1rem" },
                      fontWeight: location.pathname === "/memberList" ? 700 : 500,
                      px: 2,
                      py: 1,
                      borderRadius: 2,
                      "&:hover": {
                        backgroundColor: "rgba(255, 255, 255, 0.1)",
                        transform: "translateY(-2px)",
                      },
                      transition: "all 0.3s ease",
                      ...(location.pathname === "/memberList" && {
                        backgroundColor: "rgba(255, 255, 255, 0.15)",
                      }),
                    }}
                  >
                    Members
                  </Button>
                )}

                {userStore.isLoggedIn && (
                  <Button
                    component={RouterLink}
                    to="/create"
                    variant="contained"
                    startIcon={<Add />}
                    sx={{
                      backgroundColor: "#ff9800",
                      color: "white",
                      textTransform: "none",
                      fontSize: { xs: "0.875rem", sm: "1rem" },
                      px: 2,
                      py: 1,
                      borderRadius: 2,
                      boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
                      "&:hover": {
                        backgroundColor: "#f57c00",
                        transform: "translateY(-2px)",
                        boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
                      },
                      transition: "all 0.3s ease",
                    }}
                  >
                    Create Member
                  </Button>
                )}

                {userStore.isLoggedIn && <PasswordManagement token={userStore.token!} />}

                {userStore.isLoggedIn ? (
                  <Button
                    onClick={handleLogout}
                    variant="outlined"
                    sx={{
                      color: "white",
                      borderColor: "white",
                      textTransform: "none",
                      fontSize: { xs: "0.875rem", sm: "1rem" },
                      px: 2,
                      py: 1,
                      borderRadius: 2,
                      "&:hover": {
                        backgroundColor: "rgba(255, 255, 255, 0.1)",
                        borderColor: "white",
                        transform: "translateY(-2px)",
                      },
                      transition: "all 0.3s ease",
                    }}
                  >
                    Logout ({userStore.username})
                  </Button>
                ) : (
                  <Button
                    component={RouterLink}
                    to="/login"
                    variant="contained"
                    sx={{
                      backgroundColor: "rgba(255, 255, 255, 0.2)",
                      color: "white",
                      textTransform: "none",
                      fontSize: { xs: "0.875rem", sm: "1rem" },
                      px: 3,
                      py: 1,
                      borderRadius: 2,
                      backdropFilter: "blur(10px)",
                      "&:hover": {
                        backgroundColor: "rgba(255, 255, 255, 0.3)",
                        transform: "translateY(-2px)",
                      },
                      transition: "all 0.3s ease",
                    }}
                  >
                    Sign In
                  </Button>
                )}
              </Box>
            </Toolbar>
          </Container>
        </AppBar>
      </Box>
    </>
  );
});

export default NavBar;

function PasswordManagement({ token }: { token: string }) {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<"change" | "reset">("change");
  const [username, setUsername] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const clear = () => {
    setUsername(""); setCurrentPassword(""); setNewPassword("");
    setConfirmPassword(""); setError(""); setSuccess("");
    setShowCurrent(false); setShowNew(false); setShowConfirm(false);
  };
  const close = () => { if (!busy) { clear(); setOpen(false); } };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(""); setSuccess("");
    if (newPassword !== confirmPassword) {
      setError("New passwords do not match."); return;
    }
    setShowCurrent(false); setShowNew(false); setShowConfirm(false);
    setBusy(true);
    try {
      const base = (import.meta.env.VITE_API_URL ||
        (import.meta.env.DEV ? "http://localhost:5000/api" : apiConfig.apiUrl)).replace(/\/+$/, "");
      const response = await fetch(base + (mode === "change" ? "/account/change-password" : "/account/reset-password"), {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
        body: JSON.stringify(mode === "change"
          ? { currentPassword, newPassword }
          : { username: username.trim(), administratorPassword: currentPassword, newPassword }),
        cache: "no-store",
      });
      if (response.ok) {
        clear();
        setSuccess("Password updated successfully. Use the new password the next time you sign in.");
      } else if (response.status === 401) {
        setError("Your session has expired. Sign in again.");
      } else if (response.status === 403) {
        setError("Only an authorized administrator can reset another account.");
      } else if (response.status === 404) {
        setError("Account not found, or the password feature is not deployed yet.");
      } else if (response.status === 400) {
        const data = await response.json().catch(() => null);
        const errors = data?.errors ? Object.values(data.errors).flat().filter((v): v is string => typeof v === "string") : [];
        setError(errors.join(" ") || "Check the current password and the new password requirements.");
      } else {
        setError("Password update failed. Please try again later.");
      }
    } catch {
      setError("Unable to contact the server.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <Tooltip title="Account security">
        <IconButton aria-label="Account security" onClick={() => { clear(); setMode("change"); setOpen(true); }} sx={{ color: "white" }}>
          <Security />
        </IconButton>
      </Tooltip>
      <Dialog open={open} onClose={close} fullWidth maxWidth="sm">
        <Box component="form" onSubmit={submit}>
          <DialogTitle>Account security</DialogTitle>
          <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2, pt: "12px !important" }}>
            <TextField select label="Action" value={mode} disabled={busy}
              onChange={event => { clear(); setMode(event.target.value === "reset" ? "reset" : "change"); }}>
              <MenuItem value="change">Change my password</MenuItem>
              <MenuItem value="reset">Reset another account (administrator only)</MenuItem>
            </TextField>
            {mode === "reset" && <TextField required label="Target username" value={username} disabled={busy}
              onChange={event => setUsername(event.target.value)} autoComplete="off" />}
            <TextField required type={showCurrent ? "text" : "password"} label={mode === "reset" ? "Your administrator password" : "Current password"}
              slotProps={{ input: { endAdornment: passwordToggle(showCurrent, setShowCurrent, "current password", busy) } }}
              value={currentPassword} onChange={event => setCurrentPassword(event.target.value)} disabled={busy} autoComplete="current-password" />
            <TextField required type={showNew ? "text" : "password"} label="New password"
              slotProps={{ input: { endAdornment: passwordToggle(showNew, setShowNew, "new password", busy) } }} value={newPassword}
              onChange={event => setNewPassword(event.target.value)} disabled={busy} autoComplete="new-password"
              helperText="At least 7 characters, including uppercase, lowercase, a number and a symbol." />
            <TextField required type={showConfirm ? "text" : "password"} label="Confirm new password"
              slotProps={{ input: { endAdornment: passwordToggle(showConfirm, setShowConfirm, "confirmation password", busy) } }} value={confirmPassword}
              onChange={event => setConfirmPassword(event.target.value)} disabled={busy} autoComplete="new-password" />
            {error && <Alert severity="error">{error}</Alert>}
            {success && <Alert severity="success">{success}</Alert>}
          </DialogContent>
          <DialogActions>
            <Button onClick={close} disabled={busy}>Close</Button>
            <Button type="submit" variant="contained" disabled={busy || !!success}>{busy ? "Saving…" : "Update password"}</Button>
          </DialogActions>
        </Box>
      </Dialog>
    </>
  );
}

function passwordToggle(visible: boolean, setVisible: (next: boolean) => void, field: string, disabled: boolean) {
  return (
    <InputAdornment position="end">
      <IconButton type="button" edge="end" disabled={disabled}
        aria-label={(visible ? "Hide " : "Show ") + field} aria-pressed={visible}
        onMouseDown={event => event.preventDefault()} onClick={() => setVisible(!visible)}>
        {visible ? <VisibilityOff /> : <Visibility />}
      </IconButton>
    </InputAdornment>
  );
}
