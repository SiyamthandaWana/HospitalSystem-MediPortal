using System.ComponentModel.DataAnnotations;

namespace HospitalSystem.Models.VisitRecordDTO
{
    public class UpdateVisitRecordDto
    {
        [Required]
        public DateTime Date { get; set; }

        [Required]
        [MaxLength(500)]
        public string Diagnosis { get; set; }

        [Required]
        [MaxLength(500)]
        public string Treatment { get; set; }

        [Required]
        public Guid PatientId { get; set; }
    }
}
