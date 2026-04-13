import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { EMPTY, from, Observable, switchMap, tap } from 'rxjs';
import { PaymentMethod, Product } from '../../../products/product.models';
import { CheckoutService } from '../../checkout.service';
import { CheckboxControlValueAccessor, FormsModule } from '@angular/forms';
import { ProductService } from '../../../products/product.service';
import { AsyncPipe } from '@angular/common';
import Swal from 'sweetalert2';
// import { Router } from 'express';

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
    private router: Router,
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
        switchMap((res) => {
          return from(
            Swal.fire({
              title: res.message,
              text: `Order Confirmed, proceed to payment`,
              icon: 'success',
              showCancelButton: true,
              confirmButtonText: 'Click to pay',
              cancelButtonText: 'Cancel',
            }),
          ).pipe(
            switchMap((result) => {
              if (result.isConfirmed) {
                Swal.fire({
                  title: 'Processing payment...',
                  text: 'Please wait while we process your transaction.',
                  allowOutsideClick: false,
                  didOpen: () => {
                    Swal.showLoading();
                  },
                });

                return this.checkoutService.mockPay(Number(res.data.order.id));
              } else {
                // User cancelled, we stop the stream here
                return EMPTY;
              }
            }),
          );
        }),
      )
      .subscribe({
        next: (res) => {
          Swal.fire({
            title: 'Payment Complete',
            icon: 'success',
            confirmButtonText: 'Close',
          });
          this.router.navigate([
            `/checkout/order-summary/${res.data.order.id}`,
          ]);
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
