using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Api.Data;
using Api.Models.DTOs.Product;
using Api.Models.Entities;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Authorization;

namespace Api.Controllers
{
    [Authorize]
    [ApiController]
    [Route("api/[controller]")]
    public class ProductsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public ProductsController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<ProductResponseDto>>> GetAll()
        {
            var products = await _context.Products
                .Include(x => x.Category)
                .OrderBy(x => x.Name)
                .Select(x => new ProductResponseDto
                {
                    Id = x.Id,
                    Code = x.Code,
                    Name = x.Name,
                    Description = x.Description,
                    UnitPrice = x.UnitPrice,
                    CategoryId = x.CategoryId,
                    CategoryName = x.Category != null ? x.Category.Name : string.Empty
                })
                .ToListAsync();

            return Ok(products);
        }

        [HttpGet("{id:int}")]
        public async Task<ActionResult<ProductResponseDto>> GetById(int id)
        {
            var product = await _context.Products
                .Include(x => x.Category)
                .Where(x => x.Id == id)
                .Select(x => new ProductResponseDto
                {
                    Id = x.Id,
                    Code = x.Code,
                    Name = x.Name,
                    Description = x.Description,
                    UnitPrice = x.UnitPrice,
                    CategoryId = x.CategoryId,
                    CategoryName = x.Category != null ? x.Category.Name : string.Empty
                })
                .FirstOrDefaultAsync();

            if (product == null)
                return NotFound(new { message = "Produto não encontrado." });

            return Ok(product);
        }

        [HttpPost]
        public async Task<ActionResult<ProductResponseDto>> Create(CreateProductDto dto)
        {
            if (string.IsNullOrWhiteSpace(dto.Code))
                return BadRequest(new { message = "O código do produto é obrigatório." });

            if (string.IsNullOrWhiteSpace(dto.Name))
                return BadRequest(new { message = "O nome do produto é obrigatório." });

            if (dto.UnitPrice < 0)
                return BadRequest(new { message = "O valor unitário não pode ser negativo." });

            var categoryExists = await _context.Categories.AnyAsync(x => x.Id == dto.CategoryId);

            if (!categoryExists)
                return BadRequest(new { message = "Categoria inválida." });

            var codeExists = await _context.Products
                .AnyAsync(x => x.Code.ToLower() == dto.Code.Trim().ToLower());

            if (codeExists)
                return BadRequest(new { message = "Já existe um produto com esse código." });

            var product = new Product
            {
                Code = dto.Code.Trim(),
                Name = dto.Name.Trim(),
                Description = dto.Description?.Trim() ?? string.Empty,
                UnitPrice = dto.UnitPrice,
                CategoryId = dto.CategoryId
            };

            _context.Products.Add(product);
            await _context.SaveChangesAsync();

            var categoryName = await _context.Categories
                .Where(x => x.Id == product.CategoryId)
                .Select(x => x.Name)
                .FirstAsync();

            var response = new ProductResponseDto
            {
                Id = product.Id,
                Code = product.Code,
                Name = product.Name,
                Description = product.Description,
                UnitPrice = product.UnitPrice,
                CategoryId = product.CategoryId,
                CategoryName = categoryName
            };

            return CreatedAtAction(nameof(GetById), new { id = product.Id }, response);
        }

        [HttpPut("{id:int}")]
        public async Task<ActionResult<ProductResponseDto>> Update(int id, UpdateProductDto dto)
        {
            if (string.IsNullOrWhiteSpace(dto.Name))
                return BadRequest(new { message = "O nome do produto é obrigatório." });

            if (dto.UnitPrice < 0)
                return BadRequest(new { message = "O valor unitário não pode ser negativo." });

            var product = await _context.Products.FirstOrDefaultAsync(x => x.Id == id);

            if (product == null)
                return NotFound(new { message = "Produto não encontrado." });

            var categoryExists = await _context.Categories.AnyAsync(x => x.Id == dto.CategoryId);

            if (!categoryExists)
                return BadRequest(new { message = "Categoria inválida." });

            product.Name = dto.Name.Trim();
            product.Description = dto.Description?.Trim() ?? string.Empty;
            product.UnitPrice = dto.UnitPrice;
            product.CategoryId = dto.CategoryId;

            _context.Products.Update(product);
            await _context.SaveChangesAsync();

            var categoryName = await _context.Categories
                .Where(x => x.Id == product.CategoryId)
                .Select(x => x.Name)
                .FirstAsync();

            var response = new ProductResponseDto
            {
                Id = product.Id,
                Code = product.Code,
                Name = product.Name,
                Description = product.Description,
                UnitPrice = product.UnitPrice,
                CategoryId = product.CategoryId,
                CategoryName = categoryName
            };

            return Ok(response);
        }

        [HttpDelete("{id:int}")]
        public async Task<ActionResult> Delete(int id)
        {
            var product = await _context.Products.FirstOrDefaultAsync(x => x.Id == id);

            if (product == null)
                return NotFound(new { message = "Produto não encontrado." });

            var hasMovements = await _context.StockMovements.AnyAsync(x => x.ProductId == id);

            if (hasMovements)
                return BadRequest(new { message = "Não é possível excluir o produto porque ele possui movimentações vinculadas." });

            _context.Products.Remove(product);
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}