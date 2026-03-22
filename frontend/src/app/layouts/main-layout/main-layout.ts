import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { SidebarComponent, SidebarMenuItem } from '../../components/sidebar/sidebar';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, SidebarComponent],
  templateUrl: './main-layout.html',
})
export class MainLayoutComponent {
  private readonly router = inject(Router);

  isSidebarOpen = false;
  activeMenu = 'dashboard';

  readonly menuItems: SidebarMenuItem[] = [
    {
      key: 'dashboard',
      label: 'Dashboard',
      icon: 'mdi-view-grid-outline',
    },
    {
      key: 'produtos',
      label: 'Produtos',
      icon: 'mdi-package-variant-closed',
    },
    {
      key: 'entradas',
      label: 'Registro de entradas',
      icon: 'mdi-plus-box-outline',
    },
  ];

  constructor() {
    this.syncActiveMenu(this.router.url);

    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        this.syncActiveMenu(event.urlAfterRedirects);
      }
    });
  }

  setActiveMenu(menu: string): void {
    this.activeMenu = menu;
    this.closeSidebar();

    if (menu === 'dashboard') {
      this.router.navigate(['/dashboard']);
      return;
    }

    if (menu === 'produtos') {
      this.router.navigate(['/produtos']);
      return;
    }

    if (menu === 'entradas') {
      this.router.navigate(['/entries']);
      return;
    }
  }

  toggleSidebar(): void {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  closeSidebar(): void {
    this.isSidebarOpen = false;
  }

  private syncActiveMenu(url: string): void {
    if (url.includes('/produtos')) {
      this.activeMenu = 'produtos';
      return;
    }

    if (url.includes('/cadastrar')) {
      this.activeMenu = 'cadastrar';
      return;
    }

    if (url.includes('/entries')) {
      this.activeMenu = 'entradas';
      return;
    }

    this.activeMenu = 'dashboard';
  }
}
