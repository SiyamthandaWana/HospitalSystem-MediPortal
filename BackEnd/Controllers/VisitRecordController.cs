using HospitalSystem.Data;
using HospitalSystem.Models;
using HospitalSystem.Models.VisitRecordDTO;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;

namespace HospitalSystem.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class VisitRecordController : ControllerBase
    {
        private readonly HospitalDbContext dbcontext;

        public VisitRecordController(HospitalDbContext dbcontext)
        {
            this.dbcontext = dbcontext;
        }

        [Authorize(Roles = "Doctor")]
        [HttpGet]
        public IActionResult GetAllRecords()
        {
            var records = dbcontext.VisitRecords
                .Include(v => v.Doctor)
                .Include(v => v.Patient)
                .Select(v => new VisitRecordEntry
                {
                    Id = v.Id,
                    Date = v.Date,
                    Diagnosis = v.Diagnosis,
                    Treatment = v.Treatment,
                    DoctorId = v.DoctorId,
                    DoctorName = v.Doctor != null ? v.Doctor.FirstName + " " + v.Doctor.LastName : "",
                    PatientId = v.PatientId,
                    PatientName = v.Patient != null ? v.Patient.Name + " " + v.Patient.Surname : ""
                })
                .ToList();

            return Ok(records);
        }

        [Authorize(Roles = "Doctor")]
        [HttpGet("{id:guid}")]
        public IActionResult GetVisitRecord(Guid id)
        {
            var record = dbcontext.VisitRecords
                .Include(v => v.Doctor)
                .Include(v => v.Patient)
                .Where(v => v.Id == id)
                .Select(v => new VisitRecordEntry
                {
                    Id = v.Id,
                    Date = v.Date,
                    Diagnosis = v.Diagnosis,
                    Treatment = v.Treatment,
                    DoctorId = v.DoctorId,
                    DoctorName = v.Doctor != null ? v.Doctor.FirstName + " " + v.Doctor.LastName : "",
                    PatientId = v.PatientId,
                    PatientName = v.Patient != null ? v.Patient.Name + " " + v.Patient.Surname : ""
                })
                .FirstOrDefault();

            if (record == null) return NotFound();

            return Ok(record);
        }

        [Authorize(Roles = "Doctor")]
        [HttpPost]
        public IActionResult AddVisitRecord(VisitRecordDto addVisitRecordDto)
        {
            var doctorIdClaim = User.FindFirstValue(ClaimTypes.NameIdentifier);
            if (!Guid.TryParse(doctorIdClaim, out Guid doctorId))
                return Unauthorized("Invalid doctor ID.");

            var doctor = dbcontext.Users.Find(doctorId);
            var patient = dbcontext.Patients.Find(addVisitRecordDto.PatientId);
            if (doctor == null || patient == null)
                return BadRequest("Doctor or patient not found.");

            // Check for existing record for this patient
            var existingRecord = dbcontext.VisitRecords
                .Any(v => v.PatientId == addVisitRecordDto.PatientId);
            if (existingRecord)
                return BadRequest("A visit record for this patient already exists.");

            var newRecord = new VisitRecord
            {
                Date = addVisitRecordDto.Date,
                Diagnosis = addVisitRecordDto.Diagnosis,
                Treatment = addVisitRecordDto.Treatment,
                DoctorId = doctorId,
                Doctor = doctor,
                PatientId = patient.Id,
                Patient = patient
            };

            dbcontext.VisitRecords.Add(newRecord);
            dbcontext.SaveChanges();

            var response = new VisitRecordEntry
            {
                Id = newRecord.Id,
                Date = newRecord.Date,
                Diagnosis = newRecord.Diagnosis,
                Treatment = newRecord.Treatment,
                DoctorId = doctor.Id,
                DoctorName = doctor.FirstName + " " + doctor.LastName,
                PatientId = patient.Id,
                PatientName = patient.Name + " " + patient.Surname
            };

            return Ok(response);
        }

        [Authorize(Roles = "Doctor")]
        [HttpPut("{id:guid}")]
        public IActionResult UpdateVisitRecord(Guid id, UpdateVisitRecordDto updateVisitRecordDto)
        {
            var record = dbcontext.VisitRecords
                .Include(v => v.Doctor)
                .Include(v => v.Patient)
                .FirstOrDefault(v => v.Id == id);

            if (record == null) return NotFound();

            // Update fields
            record.Date = updateVisitRecordDto.Date;
            record.Diagnosis = updateVisitRecordDto.Diagnosis;
            record.Treatment = updateVisitRecordDto.Treatment;

            // Update patient if changed
            if (record.PatientId != updateVisitRecordDto.PatientId)
            {
                var patient = dbcontext.Patients.Find(updateVisitRecordDto.PatientId);
                if (patient == null) return BadRequest("Patient not found.");
                record.PatientId = patient.Id;
                record.Patient = patient;
            }

            dbcontext.SaveChanges();

            var response = new VisitRecordEntry
            {
                Id = record.Id,
                Date = record.Date,
                Diagnosis = record.Diagnosis,
                Treatment = record.Treatment,
                DoctorId = record.DoctorId,
                DoctorName = record.Doctor != null ? record.Doctor.FirstName + " " + record.Doctor.LastName : "",
                PatientId = record.PatientId,
                PatientName = record.Patient != null ? record.Patient.Name + " " + record.Patient.Surname : ""
            };

            return Ok(response);
        }

        [Authorize(Roles = "Doctor")]
        [HttpDelete("{id:guid}")]
        public IActionResult DeleteVisitRecord(Guid id)
        {
            var record = dbcontext.VisitRecords.Find(id);
            if (record == null) return NotFound();

            dbcontext.VisitRecords.Remove(record);
            dbcontext.SaveChanges();

            return Ok(new { message = "Visit record deleted successfully", id });
        }

        [Authorize(Roles = "Doctor")]
        [HttpGet("search")]
        public IActionResult SearchVisitRecords(string query)
        {
            if (string.IsNullOrWhiteSpace(query))
                return BadRequest("Search query cannot be empty.");

            var records = dbcontext.VisitRecords
                .Include(v => v.Patient)
                .Include(v => v.Doctor)
                .Where(v =>
                    v.Patient.Name.Contains(query) ||
                    v.Patient.Surname.Contains(query) ||
                    v.Patient.Username.Contains(query) ||
                    v.Patient.Id.ToString().Contains(query) // if patient number is ID
                )
                .Select(v => new VisitRecordEntry
                {
                    Id = v.Id,
                    Date = v.Date,
                    Diagnosis = v.Diagnosis,
                    Treatment = v.Treatment,
                    DoctorId = v.DoctorId,
                    DoctorName = v.Doctor != null ? v.Doctor.FirstName + " " + v.Doctor.LastName : "",
                    PatientId = v.PatientId,
                    PatientName = v.Patient != null ? v.Patient.Name + " " + v.Patient.Surname : ""
                })
                .ToList();

            return Ok(records);
        }
    }
}