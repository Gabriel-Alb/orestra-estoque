import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

interface ProductItem {
  code: string;
  name: string;
  subtitle: string;
  category: string;
  quantity: number;
  unitPrice: number;
}

@Component({
  selector: 'app-product-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-table.html',
})
export class ProductTableComponent {
  @Input() searchTerm = '';
  @Input() pageSize = 10;
  @Input() pageSizeOptions: number[] = [];
  @Input() currentPage = 1;
  @Input() totalPages = 1;
  @Input() products: ProductItem[] = [];

  @Output() searchChange = new EventEmitter<string>();
  @Output() create = new EventEmitter<void>();
  @Output() edit = new EventEmitter<ProductItem>();
  @Output() disable = new EventEmitter<ProductItem>();
  @Output() pageSizeChange = new EventEmitter<string>();
  @Output() previousPage = new EventEmitter<void>();
  @Output() nextPage = new EventEmitter<void>();

  onSearch(value: string): void {
    this.searchChange.emit(value);
  }

  onCreate(): void {
    this.create.emit();
  }

  onEdit(product: ProductItem): void {
    this.edit.emit(product);
  }

  onDisable(product: ProductItem): void {
    this.disable.emit(product);
  }

  onPageSizeSelect(value: string): void {
    this.pageSizeChange.emit(value);
  }

  goToPreviousPage(): void {
    this.previousPage.emit();
  }

  goToNextPage(): void {
    this.nextPage.emit();
  }

  getRowTotal(product: ProductItem): number {
    return product.quantity * product.unitPrice;
  }

  trackByCode(_: number, product: ProductItem): string {
    return product.code;
  }
}