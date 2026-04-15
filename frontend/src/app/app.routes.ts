import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [
  {
    path: 'auth',
    loadChildren: () => import('./auth/auth.routes').then((m) => m.AUTH_ROUTES),
  },
  {
    path: 'admin',
    canActivate: [roleGuard(['ADMIN'])],
    loadChildren: () =>
      import(`./admin/admin.routes`).then((m) => m.ADMIN_ROUTES),
  },

  {
    path: 'product',
    loadChildren: () =>
      import(`./products/product.routes`).then((m) => m.PRODUCT_ROUTES),
  },
  {
    path: 'checkout',
    canActivate: [authGuard],
    loadChildren: () =>
      import(`./checkout/checkout.routes`).then((m) => m.CHECKOUT_ROUTES),
  },
  {
    path: 'cart',
    canActivate: [authGuard],
    loadChildren: () => import(`./cart/cart.routes`).then((m) => m.CART_ROUTES),
  },
  {
    path: '',
    loadChildren: () => import('./home/home.routes').then((m) => m.HOME_ROUTES),
  },
  {
    path: '**',
    redirectTo: '',
  },
  //   { path: '', redirectTo: 'home' },
];
