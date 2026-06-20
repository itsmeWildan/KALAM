using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Kalam.Infrastructure.Migrations
{
    /// <inheritdoc />
    public partial class UpdateDuaEntity : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Order",
                table: "duas");

            migrationBuilder.RenameColumn(
                name: "TextLatin",
                table: "duas",
                newName: "Latin");

            migrationBuilder.RenameColumn(
                name: "TextArabic",
                table: "duas",
                newName: "Arabic");

            migrationBuilder.AlterColumn<string>(
                name: "Title",
                table: "duas",
                type: "character varying(255)",
                maxLength: 255,
                nullable: false,
                oldClrType: typeof(string),
                oldType: "character varying(200)",
                oldMaxLength: 200);

            migrationBuilder.AddForeignKey(
                name: "FK_duas_dua_categories_CategoryId",
                table: "duas",
                column: "CategoryId",
                principalTable: "dua_categories",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_duas_dua_categories_CategoryId",
                table: "duas");

            migrationBuilder.RenameColumn(
                name: "Latin",
                table: "duas",
                newName: "TextLatin");

            migrationBuilder.RenameColumn(
                name: "Arabic",
                table: "duas",
                newName: "TextArabic");

            migrationBuilder.AlterColumn<string>(
                name: "Title",
                table: "duas",
                type: "character varying(200)",
                maxLength: 200,
                nullable: false,
                oldClrType: typeof(string),
                oldType: "character varying(255)",
                oldMaxLength: 255);

            migrationBuilder.AddColumn<int>(
                name: "Order",
                table: "duas",
                type: "integer",
                nullable: false,
                defaultValue: 0);
        }
    }
}
