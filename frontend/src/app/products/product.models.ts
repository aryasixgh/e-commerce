import { Expression } from '@angular/compiler';

/**
 * Interfaces for Product response
 */
export interface AllProducts {
  success: boolean;
  message: string;
  data: {
    totalItems: number;
    page: number;
    totalPages: number;
    hasNext: boolean;
    products: Product[];
  };
}

export interface ProductType {
  id: number;
  name: string;
  description: string;
}

export interface Category {
  id: number;
  name: string;
  description: string;
  type: ProductType;
}

export interface SubCategory {
  id: number;
  name: string;
  description: string;
  // category: Category;
}

export interface Product {
  id: number;
  price: number;
  name: string;
  description: string;
  imageUrl: string;
  stockQuantity: number;
  deletedAt: string | null;
  createdAt: string;
  subCategory: SubCategory;
}

/**
 * Order Body interfaces
 */

export type PaymentMethod = 'DEBITCARD' | 'CREDITCARD' | 'COD' | 'BANKTRANSFER';

export type OrderStatus =
  | 'PENDING'
  | 'PAID'
  | 'SHIPPED'
  | 'DELIVERED'
  | 'CANCELLED'
  | 'REFUNDED'
  | 'EXPIRED';

export interface BuyNowReq {
  itemId: number;
  itemQty: number;
  paymentMethod: PaymentMethod;
}

/**
 * Response interfaces for orders
 */

export interface BuyNowRes {
  success: boolean;
  message: string;
  data: Order;
}

export interface Order {
  order: {
    id: number;
    paymentMethod: PaymentMethod;
    createdAt: string;
    subTotal: number;
    status: OrderStatus;
    user: { id: number };
  };
}

export interface DeleteProduct {
  success: boolean;
  message: string;
  data: { product: Omit<Product, 'subCategory'> };
}

export interface UpdateProduct {
  success: boolean;
  message: string;
  data: { product: UpdatedProduct };
}

export interface UpdatedProduct extends Omit<Product, 'subCategory'> {
  attributeOptions: { id: number; value: string }[];
}

export interface SearchParams {
  search: string;
  inStock: string;
  minPrice: number;
  maxPrice: number;
  subCategoryId: number;
  categoryId: number;
  typeId: number;
}
