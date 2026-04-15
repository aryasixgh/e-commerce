import { Routes } from '@angular/router';
import { UserDashboardComponent } from './components/user-dashboard/user-dashboard.component';
import { ProductDashboardComponent } from './components/product-dashboard/product-dashboard.component';
// import { ProductCardComponent } from '../products/components/product-card/product-card.component';
import { ProductChangeFormComponent } from './components/product-change-form/product-change-form.component';
import { ProductAddComponent } from './components/product-add/product-add.component';

export const ADMIN_ROUTES: Routes = [
  { path: 'user-dashboard', component: UserDashboardComponent },
  { path: 'product-dashboard', component: ProductDashboardComponent },
  { path: 'edit-product/:productId', component: ProductChangeFormComponent },
  { path: 'add-product', component: ProductAddComponent },
];
