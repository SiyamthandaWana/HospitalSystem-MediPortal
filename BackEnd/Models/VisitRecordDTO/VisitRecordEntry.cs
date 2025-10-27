namespace HospitalSystem.Models.VisitRecordDTO
{
    public class VisitRecordEntry
    {
        public Guid Id { get; set; }
        public DateTime Date { get; set; }
        public string Diagnosis { get; set; }
        public string Treatment { get; set; }

        public Guid DoctorId { get; set; }
        public string DoctorName { get; set; }

        public Guid PatientId { get; set; }
        public string PatientName { get; set; }
    }
}
