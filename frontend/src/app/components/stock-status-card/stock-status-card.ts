import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

export type StockLevel = 'low' | 'moderate' | 'good';

export interface StockStatusItem {
  code: string;
  name: string;
  subtitle: string;
  category: string;
  quantity: number;
  status: StockLevel;
  statusLabel: string;
  hint: string;
}

@Component({
  selector: 'app-stock-status-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './stock-status-card.html',
})
export class StockStatusCardComponent {
  @Input() items: StockStatusItem[] = [];

  activeFilter: StockLevel = 'low';

  currentPage = 1;
  pageSize = 10;
  readonly pageSizeOptions = [10, 20, 30];

  get filteredItems(): StockStatusItem[] {
    return this.items.filter((item) => item.status === this.activeFilter);
  }

  get totalPages(): number {
    return Math.max(1, Math.ceil(this.filteredItems.length / this.pageSize));
  }

  get paginatedItems(): StockStatusItem[] {
    const start = (this.currentPage - 1) * this.pageSize;
    const end = start + this.pageSize;

    return this.filteredItems.slice(start, end);
  }

  onFilterChange(value: string): void {
    if (value === 'low' || value === 'moderate' || value === 'good') {
      this.activeFilter = value;
      this.currentPage = 1;
    }
  }

  onPageSizeSelect(value: string): void {
    const parsedValue = Number(value);

    if (!Number.isFinite(parsedValue) || parsedValue <= 0) {
      return;
    }

    this.pageSize = parsedValue;
    this.currentPage = 1;
  }

  goToPreviousPage(): void {
    if (this.currentPage > 1) {
      this.currentPage -= 1;
    }
  }

  goToNextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage += 1;
    }
  }

  trackByCode(index: number, item: StockStatusItem): string {
    return item.code;
  }

  getRowClass(status: StockLevel): string {
    if (status === 'low') {
      return 'bg-rose-50';
    }

    if (status === 'moderate') {
      return 'bg-amber-50';
    }

    return 'bg-emerald-50';
  }

  getBadgeClass(status: StockLevel): string {
    if (status === 'low') {
      return 'border border-rose-200 bg-rose-100 text-rose-700';
    }

    if (status === 'moderate') {
      return 'border border-amber-200 bg-amber-100 text-amber-700';
    }

    return 'border border-emerald-200 bg-emerald-100 text-emerald-700';
  }

  getEmptyTitle(): string {
    if (this.activeFilter === 'low') {
      return 'Nenhum produto com estoque baixo.';
    }

    if (this.activeFilter === 'moderate') {
      return 'Nenhum produto com estoque moderado.';
    }

    return 'Nenhum produto com estoque bom.';
  }

  getEmptyDescription(): string {
    if (this.activeFilter === 'low') {
      return 'Quando houver itens em alerta, eles aparecerão aqui.';
    }

    if (this.activeFilter === 'moderate') {
      return 'Os itens em acompanhamento aparecerão aqui.';
    }

    return 'Os itens com estoque saudável aparecerão aqui.';
  }
}
