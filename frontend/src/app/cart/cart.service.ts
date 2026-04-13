import { HttpClient } from '@angular/common/http';
import { APP_ID, ApplicationInitStatus, Injectable } from '@angular/core';
import { AddReq, AddToCart, Cart, CartItems } from './cart.model';
import { BehaviorSubject, tap } from 'rxjs';
import { UntypedFormBuilder } from '@angular/forms';
import Swal from 'sweetalert2';
import { BuyNowReq, BuyNowRes, Order, PaymentMethod } from '../products/product.models';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private baseUrl = '/api';

  // cartItems = new BehaviorSubject<CartItems | null>(null);

  constructor(private httpClient: HttpClient) {}

  getCart() {
    return this.httpClient.get<CartItems>(`${this.baseUrl}/cart/get`);
  }

  reduceCartItem(itemId: number) {
    return this.httpClient.patch<any>(
      `${this.baseUrl}/cart/reduce/${itemId}`,
      {},
    );
  }

  addItemToCart(itemBody: AddReq) {
    return this.httpClient.post<AddToCart>(
      `${this.baseUrl}/cart/add`,
      itemBody,
    );
  }

  removeItemFromCart(itemId: number) {
    return this.httpClient.delete<any>(`${this.baseUrl}/cart/remove/${itemId}`);
  }

  placeCartOrder(paymentMethod: PaymentMethod) {
    return this.httpClient.post<BuyNowRes>(`${this.baseUrl}/order/cart-checkout`, {
      paymentMethod,
    });
  }
}
