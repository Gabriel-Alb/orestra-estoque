namespace Api.Models.DTOs.StockMovement
{
    public class CreateStockMovementDto
    {
        public int ProductId { get; set; }
        public string Type { get; set; } = string.Empty;
        public int Quantity { get; set; }
        public decimal? UnitPrice { get; set; }
    }
}