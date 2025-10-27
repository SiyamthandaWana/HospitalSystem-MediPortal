using Microsoft.AspNetCore.Identity;

namespace HospitalSystem.Models
{
    public class User : IdentityUser<Guid>
    {
        public string? FirstName { get; set; }

        public string? LastName { get; set; }
        public List<VisitRecord> VisitRecords { get; set; } = new();
    }
}
