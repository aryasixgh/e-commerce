import { Product } from '../products/product.models';

export interface CartItems {
  success: boolean;
  message: string;
  data: {
    totalPrice: number;
    cart: Cart[];
  };
}

export interface Cart {
  id: number;
  itemQuantity: number;
  addedOn: string;
  product: Omit<Product, 'subCategory'>;
}

export interface AddToCart {
  success: boolean;
  message: string;
  data: {
    cartItem: {
      id: number;
      itemQuantity: number;
      addedOn: string;
      user: {
        id: number;
      };
      product: {
        id: number;
      };
    };
  };
}

export interface AddReq {
  itemId: number;
  itemQty: number;
}
