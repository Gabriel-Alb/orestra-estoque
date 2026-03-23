import { Routes } from '@angular/router';
import { MainLayoutComponent } from './layouts/main-layout/main-layout';
import { DashboardComponent } from './pages/dashboard/dashboard';
import { ProductsComponent } from './pages/products/products';
import { EntriesComponent } from './pages/entries/entries';
import { LoginComponent } from './pages/login/login';
import { UsersComponent } from './pages/users/users';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    component: LoginComponent,
  },
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      {
        path: 'dashboard',
        component: DashboardComponent,
      },
      {
        path: 'produtos',
        component: ProductsComponent,
      },
      {
        path: 'entries',
        component: EntriesComponent,
      },
      {
        path: 'usuarios',
        component: UsersComponent,
      },
    ],
  },
];
