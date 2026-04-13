import {
  Order,
  OrderStatus,
  PaymentMethod,
  Product,
} from '../products/product.models';

export interface MockPayRes {
  success: boolean;
  message: string;
  data: Omit<Order, 'user'>;
}

export interface SingleOrderHistory {
  success: boolean;
  message: string;
  data: OrderHistory;
}

export interface OrderHistory {
  order: {
    id: number;
    paymentMethod: PaymentMethod;
    createdAt: string;
    subTotal: number;
    status: OrderStatus;
    orderItem: OrderItem[];
  };
}

export interface OrderItem {
  id: number;
  quantity: number;
  priceAtPurchase: number;
  product: Omit<Product, 'subCategory'>;
}
