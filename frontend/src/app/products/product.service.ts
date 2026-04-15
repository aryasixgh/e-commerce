import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import {
  AllProducts,
  BuyNowReq,
  BuyNowRes,
  DeleteProduct,
  Product,
  SearchParams,
  UpdateProduct,
} from './product.models';
import { BehaviorSubject, Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private baseUrl = '/api';

  constructor(private httpClient: HttpClient) {}

  getAllProducts(
    page: number,
    limit: number,
    searchParams: SearchParams,
  ): Observable<AllProducts> {
    console.log('Getting all products:', searchParams);
    let params = new HttpParams().set('page', page).set('limit', limit);
    // .set('search', searchParams.search)
    // .set('inStock', searchParams.inStock)
    // .set('minPrice', searchParams.minPrice)
    // .set('maxPrice', searchParams.maxPrice)
    // .set('subCategoryId', searchParams.subCategoryId)
    // .set('categoryId', searchParams.categoryId)
    // .set('typeId', searchParams.typeId);

    if (searchParams) {
      Object.entries(searchParams).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          params = params.set(key, value.toString());
        }
      });
    }

    console.log('Params: ', params);
    return this.httpClient.get<AllProducts>(`${this.baseUrl}/product/get`, {
      params,
    });
  }

  getProductDetails(productId: number) {
    return this.httpClient.get<Product>(
      `${this.baseUrl}/product/get/${productId}`,
    );
  }

  deleteProduct(productId: number) {
    return this.httpClient.delete<DeleteProduct>(
      `${this.baseUrl}/admin/remove-product/${productId}`,
    );
  }

  updateProduct(productId: number, data: FormData) {
    return this.httpClient.patch<UpdateProduct>(
      `${this.baseUrl}/admin/update-product/${productId}`,
      data,
    );
  }

  addProduct(data: FormData) {
    return this.httpClient.post<UpdateProduct>(
      `${this.baseUrl}/admin/create-product`,
      data,
    );
  }
}
