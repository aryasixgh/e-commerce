import { ExpressionType } from '@angular/compiler';
import { SubCategory } from '../products/product.models';

export interface TaxonomyRes {
  success: boolean;
  message: string;
  data: { types: Taxonomy[] };
}

export interface CategoryRes {
  success: boolean;
  message: string;
  data: { categories: Taxonomy[] };
}

export interface SubCategoryRes {
  success: boolean;
  message: string;
  data: { subCategories: Taxonomy[] };
}

export interface Taxonomy {
  id: number;
  name: string;
  description: string;
}

export interface SubCategoryResTwo {
  success: boolean;
  message: string;
  data: { subCategories: SubCategory[] }; // Use SubCategory here instead of Taxonomy
}