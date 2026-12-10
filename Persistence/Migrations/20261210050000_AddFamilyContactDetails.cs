using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.EntityFrameworkCore.Migrations;

namespace Persistence.Migrations;

[DbContext(typeof(AppDbContext))]
[Migration("20261210050000_AddFamilyContactDetails")]
public class AddFamilyContactDetails : Migration
{
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.AddColumn<string>(
            name: "ContactRole",
            table: "FamilyMembers",
            type: "nvarchar(max)",
            nullable: true);

        migrationBuilder.AddColumn<string>(
            name: "ContactPhone",
            table: "FamilyMembers",
            type: "nvarchar(max)",
            nullable: true);
    }

    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropColumn(name: "ContactPhone", table: "FamilyMembers");
        migrationBuilder.DropColumn(name: "ContactRole", table: "FamilyMembers");
    }
}
