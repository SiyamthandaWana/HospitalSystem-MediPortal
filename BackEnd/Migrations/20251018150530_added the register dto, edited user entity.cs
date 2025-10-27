using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace HospitalSystem.Migrations
{
    /// <inheritdoc />
    public partial class addedtheregisterdtoediteduserentity : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "FirstName",
                schema: "Identity",
                table: "AspNetUsers",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "LastName",
                schema: "Identity",
                table: "AspNetUsers",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");

            migrationBuilder.InsertData(
                schema: "Identity",
                table: "MedicalAidCompanies",
                columns: new[] { "Id", "Name" },
                values: new object[,]
                {
                    { new Guid("26badb2f-8374-450d-93a2-08de0cde916c"), "Bonitas" },
                    { new Guid("471541be-92a3-4b29-93a1-08de0cde916c"), "Momentum" },
                    { new Guid("c09cc259-bcd4-418e-93a0-08de0cde916c"), "Discovery" }
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DeleteData(
                schema: "Identity",
                table: "MedicalAidCompanies",
                keyColumn: "Id",
                keyValue: new Guid("26badb2f-8374-450d-93a2-08de0cde916c"));

            migrationBuilder.DeleteData(
                schema: "Identity",
                table: "MedicalAidCompanies",
                keyColumn: "Id",
                keyValue: new Guid("471541be-92a3-4b29-93a1-08de0cde916c"));

            migrationBuilder.DeleteData(
                schema: "Identity",
                table: "MedicalAidCompanies",
                keyColumn: "Id",
                keyValue: new Guid("c09cc259-bcd4-418e-93a0-08de0cde916c"));

            migrationBuilder.DropColumn(
                name: "FirstName",
                schema: "Identity",
                table: "AspNetUsers");

            migrationBuilder.DropColumn(
                name: "LastName",
                schema: "Identity",
                table: "AspNetUsers");
        }
    }
}
