using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Api.Data;
using Api.Models.DTOs.Category;
using Api.Models.Entities;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Authorization;

namespace Api.Controllers
{
    [Authorize]
    [ApiController]
    [Route("api/[controller]")]
    public class CategoriesController : ControllerBase
    {
        private readonly AppDbContext _context;

        public CategoriesController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<CategoryResponseDto>>> GetAll()
        {
            var categories = await _context.Categories
                .OrderBy(x => x.Name)
                .Select(x => new CategoryResponseDto
                {
                    Id = x.Id,
                    Name = x.Name
                })
                .ToListAsync();

            return Ok(categories);
        }

        [HttpGet("{id:int}")]
        public async Task<ActionResult<CategoryResponseDto>> GetById(int id)
        {
            var category = await _context.Categories
                .Where(x => x.Id == id)
                .Select(x => new CategoryResponseDto
                {
                    Id = x.Id,
                    Name = x.Name
                })
                .FirstOrDefaultAsync();

            if (category == null)
                return NotFound(new { message = "Categoria não encontrada." });

            return Ok(category);
        }

        [HttpPost]
        public async Task<ActionResult<CategoryResponseDto>> Create(CreateCategoryDto dto)
        {
            if (string.IsNullOrWhiteSpace(dto.Name))
                return BadRequest(new { message = "O nome da categoria é obrigatório." });

            var nameExists = await _context.Categories
                .AnyAsync(x => x.Name.ToLower() == dto.Name.Trim().ToLower());

            if (nameExists)
                return BadRequest(new { message = "Já existe uma categoria com esse nome." });

            var category = new Category
            {
                Name = dto.Name.Trim()
            };

            _context.Categories.Add(category);
            await _context.SaveChangesAsync();

            var response = new CategoryResponseDto
            {
                Id = category.Id,
                Name = category.Name
            };

            return CreatedAtAction(nameof(GetById), new { id = category.Id }, response);
        }

        [HttpPut("{id:int}")]
        public async Task<ActionResult<CategoryResponseDto>> Update(int id, UpdateCategoryDto dto)
        {
            if (string.IsNullOrWhiteSpace(dto.Name))
                return BadRequest(new { message = "O nome da categoria é obrigatório." });

            var category = await _context.Categories.FirstOrDefaultAsync(x => x.Id == id);

            if (category == null)
                return NotFound(new { message = "Categoria não encontrada." });

            var nameExists = await _context.Categories
                .AnyAsync(x => x.Id != id && x.Name.ToLower() == dto.Name.Trim().ToLower());

            if (nameExists)
                return BadRequest(new { message = "Já existe uma categoria com esse nome." });

            category.Name = dto.Name.Trim();

            _context.Categories.Update(category);
            await _context.SaveChangesAsync();

            var response = new CategoryResponseDto
            {
                Id = category.Id,
                Name = category.Name
            };

            return Ok(response);
        }

        [HttpDelete("{id:int}")]
        public async Task<ActionResult> Delete(int id)
        {
            var category = await _context.Categories.FirstOrDefaultAsync(x => x.Id == id);

            if (category == null)
                return NotFound(new { message = "Categoria não encontrada." });

            var hasProducts = await _context.Products.AnyAsync(x => x.CategoryId == id);

            if (hasProducts)
                return BadRequest(new { message = "Não é possível excluir a categoria porque ela possui produtos vinculados." });

            _context.Categories.Remove(category);
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}