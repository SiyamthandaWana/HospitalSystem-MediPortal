using HospitalSystem.Data;
using HospitalSystem.Models;
using HospitalSystem.Models.UserDTO;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;

namespace HospitalSystem.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UserController : ControllerBase
    {
        private readonly HospitalDbContext _dbcontext;
        private readonly UserManager<User> _userManager;
        private readonly RoleManager<IdentityRole<Guid>> _roleManager;

        public UserController(HospitalDbContext dbcontext,
                              UserManager<User> userManager,
                              RoleManager<IdentityRole<Guid>> roleManager)
        {
            _dbcontext = dbcontext;
            _userManager = userManager;
            _roleManager = roleManager;
        }

        [HttpGet]
        public IActionResult GetAllUsers()
        {
            return Ok(_dbcontext.Users);
        }

        [HttpPost("add-user")]
        [Authorize(Roles = "Admin")]
        public IActionResult AddUser(AddUserDto addUserDto)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var newUser = new User
            {
                FirstName = addUserDto.FirstName,
                LastName = addUserDto.LastName,
                Email = addUserDto.Email,
                UserName = addUserDto.Username // <-- Important
            };

            // Use provided password if given; otherwise, default
            string defaultPassword = string.IsNullOrWhiteSpace(addUserDto.Password)
                ? "InitialPassword123!"
                : addUserDto.Password;

            var result = _userManager.CreateAsync(newUser, defaultPassword).GetAwaiter().GetResult();

            if (!result.Succeeded)
                return BadRequest(result.Errors);

            if (!string.IsNullOrEmpty(addUserDto.Role))
            {
                _userManager.AddToRoleAsync(newUser, addUserDto.Role).GetAwaiter().GetResult();
            }

            return Ok(new
            {
                newUser.FirstName,
                newUser.LastName,
                newUser.Email,
                Username = newUser.UserName,
                Role = addUserDto.Role,
                DefaultPassword = defaultPassword
            });
        }

        [Authorize(Roles = "Admin")]
        [HttpGet("{id:guid}")]
        public IActionResult GetUser(Guid id)
        {
            var user = _dbcontext.Users.Find(id);
            if (user == null)
                return NotFound();

            return Ok(user);
        }

        [Authorize(Roles = "Admin")]
        [HttpPut("{id:guid}")]
        public IActionResult UpdateUser(Guid id, UpdateUserDto updateUserDto)
        {
            var user = _dbcontext.Users.Find(id);
            if (user == null)
                return NotFound();

            user.FirstName = updateUserDto.FirstName;
            user.LastName = updateUserDto.LastName;
            user.Email = updateUserDto.Email;

            var result = _userManager.UpdateAsync(user).GetAwaiter().GetResult();
            if (!result.Succeeded)
                return BadRequest(result.Errors);

            if (!string.IsNullOrEmpty(updateUserDto.Role))
            {
                var currentRoles = _userManager.GetRolesAsync(user).GetAwaiter().GetResult();
                _userManager.RemoveFromRolesAsync(user, currentRoles).GetAwaiter().GetResult();
                _userManager.AddToRoleAsync(user, updateUserDto.Role).GetAwaiter().GetResult();
            }

            return Ok(new
            {
                user.FirstName,
                user.LastName,
                user.Email,
                Username = user.UserName,
                Role = updateUserDto.Role
            });
        }

        [Authorize(Roles = "Admin")]
        [HttpDelete("{id:guid}")]
        public IActionResult DeleteUser(Guid id)
        {
            var user = _dbcontext.Users.Find(id);
            if (user == null)
                return NotFound();

            _dbcontext.Users.Remove(user);
            _dbcontext.SaveChanges();
            return Ok(user);
        }

        [Authorize(Roles = "Admin")]
        [HttpGet("with-roles")]
        public async Task<IActionResult> GetAllUsersWithRoles()
        {
            var users = _userManager.Users.ToList();
            var userList = new List<object>();

            foreach (var user in users)
            {
                var roles = await _userManager.GetRolesAsync(user);
                userList.Add(new
                {
                    user.Id,
                    user.FirstName,
                    user.LastName,
                    user.Email,
                    Username = user.UserName,
                    Roles = roles
                });
            }

            return Ok(userList);
        }
    }
}