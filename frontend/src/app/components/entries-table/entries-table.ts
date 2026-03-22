import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

export interface EntryTableItem {
  code: string;
  productCode: string;
  date: string;
  product: string;
  subtitle: string;
  category: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

@Component({
  selector: 'app-entries-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './entries-table.html',
})
export class EntriesTableComponent {
  @Input() entries: EntryTableItem[] = [];
  @Input() searchTerm = '';
  @Input() pageSize = 10;
  @Input() currentPage = 1;
  @Input() totalPages = 1;
  @Input() pageSizeOptions: number[] = [];

  @Output() search = new EventEmitter<string>();
  @Output() pageSizeChange = new EventEmitter<string>();
  @Output() previousPage = new EventEmitter<void>();
  @Output() nextPage = new EventEmitter<void>();
  @Output() edit = new EventEmitter<EntryTableItem>();
  @Output() deleteEntry = new EventEmitter<EntryTableItem>();

  onSearch(value: string): void {
    this.search.emit(value);
  }

  onPageSizeSelect(value: string): void {
    this.pageSizeChange.emit(value);
  }

  onPreviousPage(): void {
    this.previousPage.emit();
  }

  onNextPage(): void {
    this.nextPage.emit();
  }

  onEdit(entry: EntryTableItem): void {
    this.edit.emit(entry);
  }

  onDelete(entry: EntryTableItem): void {
    this.deleteEntry.emit(entry);
  }

  trackByCode(_index: number, entry: EntryTableItem): string {
    return entry.code;
  }
}