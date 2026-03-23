namespace Api.Models.DTOs.Inventory
{
    public class InventoryItemDto
    {
        public int ProductId { get; set; }
        public string ProductCode { get; set; } = string.Empty;
        public string ProductName { get; set; } = string.Empty;
        public string CategoryName { get; set; } = string.Empty;
        public decimal UnitPrice { get; set; }
        public int CurrentQuantity { get; set; }
        public decimal TotalStockValue { get; set; }
    }
}