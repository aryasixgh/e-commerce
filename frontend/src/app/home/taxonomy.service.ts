import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { CategoryRes, SubCategoryRes, TaxonomyRes } from './taxonomy.models';
import { Category } from '../products/product.models';

@Injectable({
  providedIn: 'root',
})
export class TaxonomyService {
  private baseUrl = '/api';

  constructor(private httpClient: HttpClient) {}

  getTypes() {
    return this.httpClient.get<TaxonomyRes>(`${this.baseUrl}/taxonomy/types`);
  }

  getCategory(typeId: number) {
    return this.httpClient.get<CategoryRes>(
      `${this.baseUrl}/taxonomy/category/${typeId}`,
    );
  }

  getSubCategory(categoryId: number) {
    return this.httpClient.get<SubCategoryRes>(
      `${this.baseUrl}/taxonomy/sub-category/${categoryId}`,
    );
  }

  getAllSubCategories() {
    return this.httpClient.get<SubCategoryRes>(
      `${this.baseUrl}/taxonomy/sub-category`,
    );
  }
}
