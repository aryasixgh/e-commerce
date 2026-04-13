import { Component } from '@angular/core';
import { ProductService } from '../product.service';
import { AsyncPipe } from '@angular/common';
import { ProductCardComponent } from '../product-card/product-card.component';

@Component({
  selector: 'app-products',
  imports: [AsyncPipe, ProductCardComponent],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css',
})
export class ProductsComponent {
  page: number = 1;
  limit: number = 10;
  pageNumbers!: number;

  constructor(public productService: ProductService) {
    this.productService.getAllProducts(this.page, this.limit).subscribe({
      next: (res) => {
        this.pageNumbers = res.data.totalPages;
      },
    });
  }

  onNextPage() {
    if (this.page < this.pageNumbers) {
      this.page = this.page + 1;
      this.productService.getAllProducts(this.page, this.limit).subscribe();
    }
  }

  onPreviousPage() {
    if (this.page > 0) {
      this.page = this.page - 1;
      this.productService.getAllProducts(this.page, this.limit).subscribe();
    }
  }
}
