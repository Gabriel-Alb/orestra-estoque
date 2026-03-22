import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

interface EntryItem {
  id: number;
  date: string;
  product: string;
  quantity: number;
  total: number;
  note?: string;
}

@Component({
  selector: 'app-entry-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './entry-table.html'
})
export class EntryTableComponent {
  @Input() searchTerm = '';
  @Input() pageSize = 5;
  @Input() pageSizeOptions: number[] = [5, 10, 20];
  @Input() currentPage = 1;
  @Input() totalPages = 1;
  @Input() entries: EntryItem[] = [];

  @Output() searchChange = new EventEmitter<string>();
  @Output() pageSizeChange = new EventEmitter<number>();
  @Output() previousPage = new EventEmitter<void>();
  @Output() nextPage = new EventEmitter<void>();

  protected onSearchInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.searchChange.emit(value);
  }

  protected onPageSizeSelect(event: Event): void {
    const value = Number((event.target as HTMLSelectElement).value);
    this.pageSizeChange.emit(value);
  }

  protected trackById(_index: number, item: EntryItem): number {
    return item.id;
  }
}