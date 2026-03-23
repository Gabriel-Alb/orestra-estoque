import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-user-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-table.html',
})
export class UserTableComponent {
  @Input() searchTerm = '';
  @Input() pageSize = 10;
  @Input() pageSizeOptions: number[] = [];
  @Input() currentPage = 1;
  @Input() totalPages = 1;
  @Input() users: any[] = [];

  @Output() searchChange = new EventEmitter<string>();
  @Output() edit = new EventEmitter<any>();
  @Output() disable = new EventEmitter<any>();
  @Output() pageSizeChange = new EventEmitter<string>();
  @Output() previousPage = new EventEmitter<void>();
  @Output() nextPage = new EventEmitter<void>();

  trackByCode(index: number, user: any): string {
    return `${user.code}-${index}`;
  }

  getRoleLabel(role: 'admin' | 'analyst'): string {
    return role === 'admin' ? 'Administrador' : 'Analista';
  }

  getStatusLabel(status: 'pending' | 'active' | 'inactive'): string {
    switch (status) {
      case 'active':
        return 'Ativo';
      case 'inactive':
        return 'Inativo';
      default:
        return 'Pendente';
    }
  }

  getStatusClasses(status: 'pending' | 'active' | 'inactive'): Record<string, boolean> {
    return {
      'border border-emerald-200 bg-emerald-50 text-emerald-700': status === 'active',
      'border border-amber-200 bg-amber-50 text-amber-700': status === 'pending',
      'border border-rose-200 bg-rose-50 text-rose-700': status === 'inactive',
    };
  }
}