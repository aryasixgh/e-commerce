import { Order } from '../products/product.models';

export interface MockPayRes {
  success: boolean;
  message: string;
  data: Omit<Order, 'user'>;
}
