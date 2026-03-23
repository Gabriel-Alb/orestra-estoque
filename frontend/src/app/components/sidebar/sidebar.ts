import { CommonModule } from '@angular/common';
import {
  Component,
  EventEmitter,
  HostListener,
  Input,
  Output,
} from '@angular/core';

export type SidebarMenuItem = {
  key: string;
  label: string;
  icon: string;
};

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sidebar.html',
})
export class SidebarComponent {
  @Input() isSidebarOpen = false;
  @Input() activeMenu = 'dashboard';
  @Input() menuItems: SidebarMenuItem[] = [];

  @Input() userInitials = 'GA';
  @Input() userName = 'Gabriel Albuquerque';
  @Input() userRole = 'Perfil administrador';

  @Output() close = new EventEmitter<void>();
  @Output() menuChange = new EventEmitter<string>();
  @Output() addUser = new EventEmitter<void>();
  @Output() logout = new EventEmitter<void>();

  isUserMenuOpen = false;

  closeSidebar(): void {
    this.close.emit();
  }

  selectMenu(menuKey: string): void {
    this.menuChange.emit(menuKey);
  }

  toggleUserMenu(event: Event): void {
    event.stopPropagation();
    this.isUserMenuOpen = !this.isUserMenuOpen;
  }

  handleAddUser(): void {
    this.isUserMenuOpen = false;
    this.addUser.emit();
  }

  handleLogout(): void {
    this.isUserMenuOpen = false;
    this.logout.emit();
  }

  @HostListener('document:click')
  closeUserMenu(): void {
    this.isUserMenuOpen = false;
  }
}