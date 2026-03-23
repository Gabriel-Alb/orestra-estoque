using System.Collections.Generic;
using System.Linq;
using System.Security.Cryptography;
using System.Text;
using System.Threading.Tasks;
using Api.Data;
using Api.Models.DTOs.User;
using Api.Models.Entities;
using Api.Models.Enums;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using Microsoft.EntityFrameworkCore;

namespace Api.Controllers
{
    [Authorize(Roles = "Administrator")]
    [ApiController]
    [Route("api/[controller]")]
    public class UsersController : ControllerBase
    {
        private readonly AppDbContext _context;

        public UsersController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<UserResponseDto>>> GetAll()
        {
            var users = await _context.Users
                .OrderBy(x => x.Name)
                .Select(x => new UserResponseDto
                {
                    Id = x.Id,
                    Name = x.Name,
                    Email = x.Email,
                    Phone = x.Phone,
                    Role = x.Role.ToString()
                })
                .ToListAsync();

            return Ok(users);
        }

        [HttpGet("{id:int}")]
        public async Task<ActionResult<UserResponseDto>> GetById(int id)
        {
            var user = await _context.Users
                .Where(x => x.Id == id)
                .Select(x => new UserResponseDto
                {
                    Id = x.Id,
                    Name = x.Name,
                    Email = x.Email,
                    Phone = x.Phone,
                    Role = x.Role.ToString()
                })
                .FirstOrDefaultAsync();

            if (user == null)
                return NotFound(new { message = "Usuário não encontrado." });

            return Ok(user);
        }

        [HttpPost]
        public async Task<ActionResult<UserResponseDto>> Create(CreateUserDto dto)
        {
            if (string.IsNullOrWhiteSpace(dto.Name))
                return BadRequest(new { message = "O nome é obrigatório." });

            if (string.IsNullOrWhiteSpace(dto.Email))
                return BadRequest(new { message = "O e-mail é obrigatório." });

            if (string.IsNullOrWhiteSpace(dto.Password))
                return BadRequest(new { message = "A senha é obrigatória." });

            var emailExists = await _context.Users
                .AnyAsync(x => x.Email.ToLower() == dto.Email.Trim().ToLower());

            if (emailExists)
                return BadRequest(new { message = "Já existe um usuário com esse e-mail." });

            if (!TryParseRole(dto.Role, out var role))
                return BadRequest(new { message = "O perfil deve ser 'Administrator' ou 'Analyst'." });

            var user = new User
            {
                Name = dto.Name.Trim(),
                Email = dto.Email.Trim(),
                Phone = dto.Phone?.Trim() ?? string.Empty,
                PasswordHash = HashPassword(dto.Password),
                Role = role
            };

            _context.Users.Add(user);
            await _context.SaveChangesAsync();

            var response = new UserResponseDto
            {
                Id = user.Id,
                Name = user.Name,
                Email = user.Email,
                Phone = user.Phone,
                Role = user.Role.ToString()
            };

            return CreatedAtAction(nameof(GetById), new { id = user.Id }, response);
        }

        [HttpPut("{id:int}")]
        public async Task<ActionResult<UserResponseDto>> Update(int id, UpdateUserDto dto)
        {
            if (string.IsNullOrWhiteSpace(dto.Name))
                return BadRequest(new { message = "O nome é obrigatório." });

            if (string.IsNullOrWhiteSpace(dto.Email))
                return BadRequest(new { message = "O e-mail é obrigatório." });

            var user = await _context.Users.FirstOrDefaultAsync(x => x.Id == id);

            if (user == null)
                return NotFound(new { message = "Usuário não encontrado." });

            var emailExists = await _context.Users
                .AnyAsync(x => x.Id != id && x.Email.ToLower() == dto.Email.Trim().ToLower());

            if (emailExists)
                return BadRequest(new { message = "Já existe um usuário com esse e-mail." });

            if (!TryParseRole(dto.Role, out var role))
                return BadRequest(new { message = "O perfil deve ser 'Administrator' ou 'Analyst'." });

            user.Name = dto.Name.Trim();
            user.Email = dto.Email.Trim();
            user.Phone = dto.Phone?.Trim() ?? string.Empty;
            user.Role = role;

            _context.Users.Update(user);
            await _context.SaveChangesAsync();

            var response = new UserResponseDto
            {
                Id = user.Id,
                Name = user.Name,
                Email = user.Email,
                Phone = user.Phone,
                Role = user.Role.ToString()
            };

            return Ok(response);
        }

        [HttpDelete("{id:int}")]
        public async Task<ActionResult> Delete(int id)
        {
            var user = await _context.Users.FirstOrDefaultAsync(x => x.Id == id);

            if (user == null)
                return NotFound(new { message = "Usuário não encontrado." });

            _context.Users.Remove(user);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private static bool TryParseRole(string roleValue, out UserRole role)
        {
            role = UserRole.Analyst;

            if (string.IsNullOrWhiteSpace(roleValue))
                return false;

            var normalized = roleValue.Trim().ToLower();

            if (normalized == "administrator" || normalized == "admin")
            {
                role = UserRole.Administrator;
                return true;
            }

            if (normalized == "analyst" || normalized == "analista")
            {
                role = UserRole.Analyst;
                return true;
            }

            return false;
        }

        private static string HashPassword(string password)
        {
            using var sha256 = SHA256.Create();
            var bytes = Encoding.UTF8.GetBytes(password);
            var hash = sha256.ComputeHash(bytes);
            return string.Concat(hash.Select(x => x.ToString("x2")));
        }
    }
}