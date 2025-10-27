using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace HospitalSystem.Migrations
{
    /// <inheritdoc />
    public partial class fixpatientandmedicalaidcompanyrelationship : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Patients_MedicalAidCompanies_SelectedAidId",
                schema: "Identity",
                table: "Patients");

            migrationBuilder.DropIndex(
                name: "IX_Patients_SelectedAidId",
                schema: "Identity",
                table: "Patients");

            migrationBuilder.DropColumn(
                name: "SelectedAidId",
                schema: "Identity",
                table: "Patients");

            migrationBuilder.CreateIndex(
                name: "IX_Patients_MedicalAidId",
                schema: "Identity",
                table: "Patients",
                column: "MedicalAidId");

            migrationBuilder.AddForeignKey(
                name: "FK_Patients_MedicalAidCompanies_MedicalAidId",
                schema: "Identity",
                table: "Patients",
                column: "MedicalAidId",
                principalSchema: "Identity",
                principalTable: "MedicalAidCompanies",
                principalColumn: "Id");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Patients_MedicalAidCompanies_MedicalAidId",
                schema: "Identity",
                table: "Patients");

            migrationBuilder.DropIndex(
                name: "IX_Patients_MedicalAidId",
                schema: "Identity",
                table: "Patients");

            migrationBuilder.AddColumn<Guid>(
                name: "SelectedAidId",
                schema: "Identity",
                table: "Patients",
                type: "uniqueidentifier",
                nullable: true);

            migrationBuilder.CreateIndex(
                name: "IX_Patients_SelectedAidId",
                schema: "Identity",
                table: "Patients",
                column: "SelectedAidId");

            migrationBuilder.AddForeignKey(
                name: "FK_Patients_MedicalAidCompanies_SelectedAidId",
                schema: "Identity",
                table: "Patients",
                column: "SelectedAidId",
                principalSchema: "Identity",
                principalTable: "MedicalAidCompanies",
                principalColumn: "Id");
        }
    }
}
