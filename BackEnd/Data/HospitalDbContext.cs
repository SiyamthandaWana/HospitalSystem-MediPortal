using HospitalSystem.Models;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace HospitalSystem.Data
{
    public class HospitalDbContext : IdentityDbContext<User, IdentityRole<Guid>, Guid>
    {
        public HospitalDbContext(DbContextOptions<HospitalDbContext> options) : base(options)
        {

        }

        public DbSet<Patient> Patients { get; set; }

        public DbSet<VisitRecord> VisitRecords { get; set; }

        public DbSet<MedicalAidCompany> MedicalAidCompanies { get; set; }

        protected override void OnModelCreating(ModelBuilder builder)
        {
            base.OnModelCreating(builder);

            builder.HasDefaultSchema("Identity");

            //stops the system from creating new guid everytime a migration is added
            builder.Entity<MedicalAidCompany>().HasData(
            new MedicalAidCompany { Id = Guid.Parse("c09cc259-bcd4-418e-93a0-08de0cde916c"), Name = "Discovery" },
            new MedicalAidCompany { Id = Guid.Parse("471541be-92a3-4b29-93a1-08de0cde916c"), Name = "Momentum" },
            new MedicalAidCompany { Id = Guid.Parse("26badb2f-8374-450d-93a2-08de0cde916c"), Name = "Bonitas" }
            );
        }
    }
}
