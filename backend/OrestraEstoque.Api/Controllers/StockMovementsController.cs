using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Api.Data;
using Api.Models.DTOs.StockMovement;
using Api.Models.Entities;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Authorization;

namespace Api.Controllers
{
    [Authorize]
    [ApiController]
    [Route("api/[controller]")]
    public class StockMovementsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public StockMovementsController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<StockMovementResponseDto>>> GetAll()
        {
            var movements = await _context.StockMovements
                .Include(x => x.Product)
                .OrderByDescending(x => x.MovementDate)
                .ThenByDescending(x => x.Id)
                .Select(x => new StockMovementResponseDto
                {
                    Id = x.Id,
                    ProductId = x.ProductId,
                    ProductName = x.Product != null ? x.Product.Name : string.Empty,
                    ProductCode = x.Product != null ? x.Product.Code : string.Empty,
                    Type = x.Type,
                    Quantity = x.Quantity,
                    UnitPrice = x.UnitPrice,
                    TotalValue = x.TotalValue,
                    MovementDate = x.MovementDate
                })
                .ToListAsync();

            return Ok(movements);
        }

        [HttpGet("{id:int}")]
        public async Task<ActionResult<StockMovementResponseDto>> GetById(int id)
        {
            var movement = await _context.StockMovements
                .Include(x => x.Product)
                .Where(x => x.Id == id)
                .Select(x => new StockMovementResponseDto
                {
                    Id = x.Id,
                    ProductId = x.ProductId,
                    ProductName = x.Product != null ? x.Product.Name : string.Empty,
                    ProductCode = x.Product != null ? x.Product.Code : string.Empty,
                    Type = x.Type,
                    Quantity = x.Quantity,
                    UnitPrice = x.UnitPrice,
                    TotalValue = x.TotalValue,
                    MovementDate = x.MovementDate
                })
                .FirstOrDefaultAsync();

            if (movement == null)
                return NotFound(new { message = "Movimentação não encontrada." });

            return Ok(movement);
        }

        [HttpPost]
        public async Task<ActionResult<StockMovementResponseDto>> Create(CreateStockMovementDto dto)
        {
            if (dto.ProductId <= 0)
                return BadRequest(new { message = "O produto é obrigatório." });

            if (dto.Quantity <= 0)
                return BadRequest(new { message = "A quantidade deve ser maior que zero." });

            if (string.IsNullOrWhiteSpace(dto.Type))
                return BadRequest(new { message = "O tipo da movimentação é obrigatório." });

            var normalizedType = dto.Type.Trim().ToLower();

            if (normalizedType != "entry" && normalizedType != "exit")
                return BadRequest(new { message = "O tipo da movimentação deve ser 'Entry' ou 'Exit'." });

            var product = await _context.Products
                .FirstOrDefaultAsync(x => x.Id == dto.ProductId);

            if (product == null)
                return BadRequest(new { message = "Produto não encontrado." });

            var unitPrice = dto.UnitPrice.HasValue && dto.UnitPrice.Value > 0
                ? dto.UnitPrice.Value
                : product.UnitPrice;

            if (unitPrice < 0)
                return BadRequest(new { message = "O valor unitário não pode ser negativo." });

            if (normalizedType == "exit")
            {
                var currentStock = await _context.StockMovements
                    .Where(x => x.ProductId == dto.ProductId)
                    .SumAsync(x => x.Type == "Entry" ? x.Quantity : -x.Quantity);

                if (currentStock < dto.Quantity)
                    return BadRequest(new { message = "Estoque insuficiente para realizar a saída." });
            }

            var movementType = normalizedType == "entry" ? "Entry" : "Exit";

            var movement = new StockMovement
            {
                ProductId = dto.ProductId,
                Type = movementType,
                Quantity = dto.Quantity,
                UnitPrice = unitPrice,
                TotalValue = dto.Quantity * unitPrice,
                MovementDate = DateTime.Now
            };

            _context.StockMovements.Add(movement);
            await _context.SaveChangesAsync();

            var response = new StockMovementResponseDto
            {
                Id = movement.Id,
                ProductId = movement.ProductId,
                ProductName = product.Name,
                ProductCode = product.Code,
                Type = movement.Type,
                Quantity = movement.Quantity,
                UnitPrice = movement.UnitPrice,
                TotalValue = movement.TotalValue,
                MovementDate = movement.MovementDate
            };

            return CreatedAtAction(nameof(GetById), new { id = movement.Id }, response);
        }
    }
}