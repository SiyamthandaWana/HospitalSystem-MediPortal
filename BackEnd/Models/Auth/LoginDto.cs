using System.ComponentModel.DataAnnotations;

namespace HospitalSystem.Models.Auth
{
    public class LoginDto
    {
        [Required]
        public string Identifier { get; set; }

        [Required]
        public string Password { get; set; }
    }
}
