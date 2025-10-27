using HospitalSystem.Data;
using HospitalSystem.Models;
using HospitalSystem.Models.PatientDTO;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace HospitalSystem.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PatientController : ControllerBase
    {
        private readonly HospitalDbContext _dbContext;

        public PatientController(HospitalDbContext dbContext)
        {
            _dbContext = dbContext;
        }

        // GET: api/Patient/GetAllPatients
        [Authorize(Roles = "Assistant, Doctor")]
        [HttpGet("GetAllPatients")]
        public IActionResult GetAllPatients()
        {
            var patients = _dbContext.Patients
                .Include(p => p.MedicalAidCompany)
                .Select(p => new
                {
                    p.Id,
                    p.Name,
                    p.Surname,
                    p.Username,
                    p.Gender,
                    p.HomeAddress,
                    p.Email,
                    p.Phone,
                    p.MedicalAid,
                    MedicalAidCompanyName = p.MedicalAidCompany != null ? p.MedicalAidCompany.Name : null
                })
                .ToList();

            return Ok(patients);
        }

        // GET: api/Patient/{id}
        [Authorize(Roles = "Assistant")]
        [HttpGet("{id:guid}")]
        public IActionResult GetPatient(Guid id)
        {
            var patient = _dbContext.Patients
                .Include(p => p.MedicalAidCompany)
                .Where(p => p.Id == id)
                .Select(p => new
                {
                    p.Id,
                    p.Name,
                    p.Surname,
                    p.Username,
                    p.Gender, 
                    p.HomeAddress,
                    p.Email,
                    p.Phone,
                    p.MedicalAid,
                    MedicalAidCompanyName = p.MedicalAidCompany != null ? p.MedicalAidCompany.Name : null
                })
                .FirstOrDefault();

            if (patient == null)
                return NotFound();

            return Ok(patient);
        }

        // POST: api/Patient/AddPatient
        [Authorize(Roles = "Assistant")]
        [HttpPost("AddPatient")]
        public IActionResult AddPatient(AddPatientDto dto)
        {
            var newPatient = new Patient
            {
                Name = dto.Name,
                Surname = dto.Surname,
                Username = dto.Username,
                Gender = dto.Gender, 
                HomeAddress = dto.HomeAddress,
                Email = dto.Email,
                Phone = dto.Phone,
                MedicalAid = dto.MedicalAid,
                MedicalAidId = dto.MedicalAid ? dto.MedicalAidId : null
            };

            _dbContext.Patients.Add(newPatient);
            _dbContext.SaveChanges();
            return Ok(newPatient);
        }

        // PUT: api/Patient/{id}
        [Authorize(Roles = "Assistant")]
        [HttpPut("{id:guid}")]
        public IActionResult UpdatePatient(Guid id, UpdatePatientDto dto)
        {
            var patient = _dbContext.Patients.Find(id);
            if (patient == null)
                return NotFound();

            patient.Name = dto.Name;
            patient.Surname = dto.Surname;
            patient.Username = dto.Username;
            patient.Gender = dto.Gender; 
            patient.HomeAddress = dto.HomeAddress;
            patient.Email = dto.Email;
            patient.Phone = dto.Phone;
            patient.MedicalAid = dto.MedicalAid;
            patient.MedicalAidId = dto.MedicalAid ? dto.MedicalAidId : null;

            _dbContext.SaveChanges();
            return Ok(patient);
        }

        // DELETE: api/Patient/{id}
        [Authorize(Roles = "Assistant")]
        [HttpDelete("{id:guid}")]
        public IActionResult DeletePatient(Guid id)
        {
            var patient = _dbContext.Patients.Find(id);
            if (patient == null)
                return NotFound();

            _dbContext.Patients.Remove(patient);
            _dbContext.SaveChanges();
            return Ok(patient);
        }
    }
}