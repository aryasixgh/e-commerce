import { Routes } from '@angular/router';
import { CheckoutComponent } from './components/checkout/checkout.component';
import { PaymentComponent } from './components/payment/payment.component';
import { OrderSummaryComponent } from './components/order-summary/order-summary.component';

export const CHECKOUT_ROUTES: Routes = [
  {
    path: '',
    component: CheckoutComponent,
  },
  {
    path: ':itemId',
    component: CheckoutComponent,
  },
  { path: 'payment', component: PaymentComponent },
  {
    path: 'order-summary/:orderId',
    component: OrderSummaryComponent,
  },
];
