using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Kalam.Infrastructure.Migrations
{
    /// <inheritdoc />
    public partial class AddTextTajweed : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "TextTajweed",
                table: "ayahs",
                type: "text",
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "TextTajweed",
                table: "ayahs");
        }
    }
}
