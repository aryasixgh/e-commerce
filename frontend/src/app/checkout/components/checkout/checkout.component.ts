import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Observable, switchMap, tap } from 'rxjs';
import { PaymentMethod, Product } from '../../../products/product.models';
import { CheckoutService } from '../../checkout.service';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../../products/product.service';
import { AsyncPipe } from '@angular/common';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-checkout',
  imports: [FormsModule, AsyncPipe],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.css',
})
export class CheckoutComponent implements OnInit {
  product$!: Observable<Product>;
  paymentMethod: PaymentMethod[] = [
    'DEBITCARD',
    'CREDITCARD',
    'COD',
    'BANKTRANSFER',
  ];
  constructor(
    private routes: ActivatedRoute,
    public checkoutService: CheckoutService,
    public productService: ProductService,
  ) {}

  ngOnInit(): void {
    this.product$ = this.productService.getProductDetails(
      this.checkoutService.buyNowDetails.itemId,
    );
    // throw new Error('Method not implemented.');
  }

  onPayment() {
    this.checkoutService
      .buyNow()
      .pipe(
        tap((res) => {
          Swal.fire({
            title: res.message,
            text: `Order Confirmed, proceed to payment`,
            icon: 'success',
            confirmButtonText: 'Click to pay',
          });
        }),
        switchMap((res) => this.checkoutService.mockPay(res.data.id)),
      )
      .subscribe({
        next: (res) => {
          Swal.fire({
            title: 'Payment Complete',
            icon: 'success',
            confirmButtonText: 'Close',
          });
        },
        error: (err) => {
          console.error('An error occurred:', err);
          Swal.fire({
            title: 'Error',
            text: err.error.message,
            icon: 'error',
          });
        },
      });
  }
}
