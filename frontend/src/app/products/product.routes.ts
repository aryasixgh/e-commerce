import { Routes } from '@angular/router';
import { Router } from 'express';
import { ProductsComponent } from './components/products/products.component';
import { ProductDetailsComponent } from './components/product-details/product-details.component';
import { ProductResultComponent } from './components/product-result/product-result.component';

export const PRODUCT_ROUTES: Routes = [
  { path: '', component: ProductsComponent },
  { path: 'item/:productId', component: ProductDetailsComponent },
  { path: 'results', component: ProductResultComponent },
];
