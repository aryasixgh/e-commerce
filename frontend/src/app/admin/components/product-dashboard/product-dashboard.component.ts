import { Component } from '@angular/core';
import { ProductService } from '../../../products/product.service';
import { ProductsComponent } from '../../../products/components/products/products.component';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-product-dashboard',
  imports: [ProductsComponent, RouterLink],
  templateUrl: './product-dashboard.component.html',
  styleUrl: './product-dashboard.component.css',
})
export class ProductDashboardComponent {
  constructor(private productService: ProductService) {}
}
