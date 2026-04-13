import { Routes } from '@angular/router';
import { Router } from 'express';
import { ProductsComponent } from './products/products.component';
import { ProductDetailsComponent } from './product-details/product-details.component';

export const PRODUCT_ROUTES: Routes = [
  { path: '', component: ProductsComponent },
  { path: ':productId', component: ProductDetailsComponent },
];
