import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BuyNowReq, BuyNowRes } from '../products/product.models';
import { MockPayRes, SingleOrderHistory } from './checkout.models';

@Injectable({
  providedIn: 'root',
})
export class CheckoutService {
  private baseUrl = '/api';

  buyNowDetails: BuyNowReq = { itemId: 0, itemQty: 1, paymentMethod: 'COD' };

  constructor(private httpClient: HttpClient) {}

  buyNow() {
    return this.httpClient.post<BuyNowRes>(
      `${this.baseUrl}/order/buy-now`,
      this.buyNowDetails,
    );
  }

  mockPay(orderId: number) {
    return this.httpClient.patch<MockPayRes>(
      `${this.baseUrl}/order/pay/${orderId}`,
      {},
    );
  }

  orderSummary(orderId: number) {
    return this.httpClient.get<SingleOrderHistory>(
      `${this.baseUrl}/order/history/${orderId}`,
    );
  }
}
