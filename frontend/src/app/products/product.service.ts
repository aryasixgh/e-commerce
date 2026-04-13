import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AllProducts, BuyNowReq, BuyNowRes, Product } from './product.models';
import { BehaviorSubject, Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private baseUrl = '/api';

  constructor(private httpClient: HttpClient) {}

  getAllProducts(page: number, limit: number): Observable<AllProducts> {
    console.log('Getting all products');
    return this.httpClient.get<AllProducts>(
      `${this.baseUrl}/product/get?page=${page}&limit=${limit}`,
    );
  }

  getProductDetails(productId: number) {
    return this.httpClient.get<Product>(
      `${this.baseUrl}/product/get/${productId}`,
    );
  }
}
