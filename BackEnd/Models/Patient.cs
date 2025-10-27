using System.ComponentModel.DataAnnotations.Schema;
using System.Security;

namespace HospitalSystem.Models
{
    public class Patient
    {
        public Guid Id { get; set; }
        public required string Name { get; set; }
        public required string Surname { get; set; }
        public required string Username { get; set; }
        public required bool Gender { get; set; }
        public required string HomeAddress { get; set; }
        public required string Email { get; set; }
        public required string Phone { get; set; }
        public required bool MedicalAid { get; set; }

        public Guid? MedicalAidId { get; set; }

        [ForeignKey("MedicalAidId")]
        public MedicalAidCompany? MedicalAidCompany { get; set; }

        public List<VisitRecord> VisitRecords { get; set; } = new();
    }
}
