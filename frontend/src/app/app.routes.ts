import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'auth',
    loadChildren: () => import('./auth/auth.routes').then((m) => m.AUTH_ROUTES),
  },
  {
    path: 'admin',
    loadChildren: () =>
      import(`./admin/admin.routes`).then((m) => m.ADMIN_ROUTES),
  },
  {
    path: '',
    loadChildren: () => import('./home/home.routes').then((m) => m.HOME_ROUTES),
  },
  {
    path: 'product',
    loadChildren: () =>
      import(`./products/product.routes`).then((m) => m.PRODUCT_ROUTES),
  },
  {
    path: 'checkout',
    loadChildren: () =>
      import(`./checkout/checkout.routes`).then((m) => m.CHECKOUT_ROUTES),
  },
  //   { path: '', redirectTo: 'home' },
];
