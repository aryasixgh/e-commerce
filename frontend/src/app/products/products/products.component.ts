import { Component } from '@angular/core';
import { ProductService } from '../product.service';
import { AsyncPipe } from '@angular/common';
import { ProductCardComponent } from '../product-card/product-card.component';
import { BehaviorSubject, switchMap, tap } from 'rxjs';
import { Router } from '@angular/router';

@Component({
  selector: 'app-products',
  imports: [AsyncPipe, ProductCardComponent],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css',
})
export class ProductsComponent {
  private pageSubejct = new BehaviorSubject<number>(1);
  limit: number = 9;
  totalPages: number = 0;

  products$ = this.pageSubejct.asObservable().pipe(
    switchMap((page) => this.productService.getAllProducts(page, this.limit)),
    tap((res) => (this.totalPages = res.data.totalPages)),
  );

  constructor(
    public productService: ProductService,
    private router: Router,
  ) {}

  onNextPage() {
    if (this.pageSubejct.value < this.totalPages) {
      this.pageSubejct.next(this.pageSubejct.value + 1);
      this.router.navigate(['/product']);
    }
  }

  onPreviousPage() {
    if (this.pageSubejct.value > 1) {
      this.pageSubejct.next(this.pageSubejct.value - 1);
    }
  }
}
