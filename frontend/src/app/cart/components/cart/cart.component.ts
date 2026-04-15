import { Component, OnInit } from '@angular/core';
// import { CartService } from '../../cart.service';
import { EMPTY, from, Observable, startWith, Subject, switchMap } from 'rxjs';
import { AsyncPipe, CurrencyPipe, DatePipe } from '@angular/common';
import { CartService } from '../../cart.service';
import { AddReq } from '../../cart.model';
import Swal from 'sweetalert2';
import { PaymentMethod } from '../../../products/product.models';
import { FormsModule } from '@angular/forms';
import { ReturnStatement } from '@angular/compiler';
import { CheckoutService } from '../../../checkout/checkout.service';
import { title } from 'node:process';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-cart',
  imports: [AsyncPipe, FormsModule, CurrencyPipe, DatePipe, RouterLink],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css',
})
export class CartComponent implements OnInit {
  refreshCart$ = new Subject<void>();
  paymentMethods: PaymentMethod[] = [
    'DEBITCARD',
    'CREDITCARD',
    'COD',
    'BANKTRANSFER',
  ];

  paymentMethod: PaymentMethod = 'COD';

  cartItem$ = this.refreshCart$.pipe(
    startWith(null),
    switchMap(() => this.cartService.getCart()),
  );
  addBody: AddReq = { itemId: 0, itemQty: 0 };

  constructor(
    public cartService: CartService,
    private checkoutService: CheckoutService,
    private router: Router,
  ) {}

  ngOnInit(): void {}

  refresh() {
    this.refreshCart$.next();
  }

  onRemoveItem(itemId: number) {
    Swal.fire({
      title: 'Are you sure?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Confirm',
      cancelButtonText: 'Cancel',
    }).then((result) => {
      if (result.isConfirmed) {
        this.cartService.removeItemFromCart(itemId).subscribe();
        this.refresh();
      }
    });
  }

  onReduceQuantity(itemId: number) {
    this.cartService.reduceCartItem(itemId).subscribe({
      next: (res) => {
        console.log(res);
      },
      error: (err) => {
        console.error(err);
      },
    });
    this.refresh();
  }

  onIncreaseQuantity(addBody: AddReq) {
    this.cartService.addItemToCart(addBody).subscribe({
      next: (res) => {
        console.log(res);
      },
      error: (err) => {
        console.error(err);
      },
    });
    this.refresh();
  }

  onPlaceCartOrder() {
    this.cartService
      .placeCartOrder(this.paymentMethod)
      .pipe(
        switchMap((res) => {
          return from(
            Swal.fire({
              title: 'Order placed',
              text: 'Order Confirmed, proceed to payment',
              icon: 'success',
              showCancelButton: true,
              confirmButtonText: 'Proceed',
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
          Swal.fire({
            title: 'Payment Failed',
            text: err,
            icon: 'error',
            confirmButtonText: 'Close',
          });
        },
      });
  }
}
