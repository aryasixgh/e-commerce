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
