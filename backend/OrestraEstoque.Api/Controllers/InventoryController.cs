using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Api.Data;
using Api.Models.DTOs.Inventory;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Authorization;

namespace Api.Controllers
{
    [Authorize]
    [ApiController]
    [Route("api/[controller]")]
    public class InventoryController : ControllerBase
    {
        private readonly AppDbContext _context;

        public InventoryController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<InventoryItemDto>>> GetAll()
        {
            var inventory = await _context.Products
                .Include(x => x.Category)
                .OrderBy(x => x.Name)
                .Select(x => new InventoryItemDto
                {
                    ProductId = x.Id,
                    ProductCode = x.Code,
                    ProductName = x.Name,
                    CategoryName = x.Category != null ? x.Category.Name : string.Empty,
                    UnitPrice = x.UnitPrice,
                    CurrentQuantity = _context.StockMovements
                        .Where(m => m.ProductId == x.Id)
                        .Select(m => (int?)(m.Type == "Entry" ? m.Quantity : -m.Quantity))
                        .Sum() ?? 0,
                    TotalStockValue = ((_context.StockMovements
                        .Where(m => m.ProductId == x.Id)
                        .Select(m => (int?)(m.Type == "Entry" ? m.Quantity : -m.Quantity))
                        .Sum() ?? 0) * x.UnitPrice)
                })
                .ToListAsync();

            return Ok(inventory);
        }

        [HttpGet("{productId:int}")]
        public async Task<ActionResult<InventoryItemDto>> GetByProductId(int productId)
        {
            var inventoryItem = await _context.Products
                .Include(x => x.Category)
                .Where(x => x.Id == productId)
                .Select(x => new InventoryItemDto
                {
                    ProductId = x.Id,
                    ProductCode = x.Code,
                    ProductName = x.Name,
                    CategoryName = x.Category != null ? x.Category.Name : string.Empty,
                    UnitPrice = x.UnitPrice,
                    CurrentQuantity = _context.StockMovements
                        .Where(m => m.ProductId == x.Id)
                        .Select(m => (int?)(m.Type == "Entry" ? m.Quantity : -m.Quantity))
                        .Sum() ?? 0,
                    TotalStockValue = ((_context.StockMovements
                        .Where(m => m.ProductId == x.Id)
                        .Select(m => (int?)(m.Type == "Entry" ? m.Quantity : -m.Quantity))
                        .Sum() ?? 0) * x.UnitPrice)
                })
                .FirstOrDefaultAsync();

            if (inventoryItem == null)
                return NotFound(new { message = "Produto não encontrado." });

            return Ok(inventoryItem);
        }
    }
}