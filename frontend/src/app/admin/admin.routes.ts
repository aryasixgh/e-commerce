import { Routes } from '@angular/router';
import { UserDashboardComponent } from './components/user-dashboard/user-dashboard.component';
import { ProductDashboardComponent } from './components/product-dashboard/product-dashboard.component';

export const ADMIN_ROUTES: Routes = [
  { path: 'user-dashboard', component: UserDashboardComponent },
  { path: 'product-dashboard', component: ProductDashboardComponent },
];
