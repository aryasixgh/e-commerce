import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AllProducts, BuyNowReq, BuyNowRes, Product } from './product.models';
import { BehaviorSubject, Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private baseUrl = '/api';

  allProducts = new BehaviorSubject<AllProducts | null>(null);
  singleProduct = new BehaviorSubject<Product | null>(null);
  singleProduct$ = this.singleProduct.asObservable();

  constructor(private httpClient: HttpClient) {
    this.getAllProducts(1, 10).subscribe();
  }

  getAllProducts(page: number, limit: number): Observable<AllProducts> {
    console.log('Getting all products');
    return this.httpClient
      .get<AllProducts>(
        `${this.baseUrl}/product/get?page=${page}&limit=${limit}`,
      )
      .pipe(
        tap((res) => {
          this.allProducts.next(res);
        }),
      );
  }

  getProductDetails(productId: number) {
    return this.httpClient
      .get<Product>(`${this.baseUrl}/product/get/${productId}`)
      .pipe(
        tap((res) => {
          this.singleProduct.next(res);
        }),
      );
  }


}
