import { Component, OnInit, StreamingResourceOptions } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { ProductService } from '../../product.service';
import { AsyncPipe, CurrencyPipe } from '@angular/common';
import { Observable, switchMap, tap } from 'rxjs';
import { BuyNowReq, PaymentMethod, Product } from '../../product.models';
import { User } from '../../../core/shared/global.model';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../auth/auth.service';
import { CheckoutService } from '../../../checkout/checkout.service';
import { CartService } from '../../../cart/cart.service';
import { AddReq } from '../../../cart/cart.model';
import { subscribe } from 'node:diagnostics_channel';
import Swal from 'sweetalert2';
// import { Router } from 'express';

@Component({
  selector: 'app-product-details',
  imports: [AsyncPipe, FormsModule, CurrencyPipe],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css',
})
export class ProductDetailsComponent implements OnInit {
  paymentMethod: PaymentMethod[] = [
    'DEBITCARD',
    'CREDITCARD',
    'COD',
    'BANKTRANSFER',
  ];
  product$!: Observable<Product>;

  // buyNowDetails: BuyNowReq = { itemId: 0, itemQty: 1, paymentMethod: 'COD' };
  itemQty: number[] = [];
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private authService: AuthService,
    public productService: ProductService,
    public checkoutService: CheckoutService,
    public cartService: CartService,
  ) {}

  ngOnInit(): void {
    this.product$ = this.route.paramMap.pipe(
      switchMap((params) => {
        const id = parseInt(params.get('productId') || '0');
        return this.productService.getProductDetails(id);
      }),
      tap((product) => {
        if (product) {
          this.itemQty = Array.from(
            { length: product.stockQuantity },
            (_, i) => i + 1,
          );
          this.checkoutService.buyNowDetails.itemId = product.id;
        }
      }),
    );
    // throw new Error('Method not implemented.');
  }

  onAddToCart(addBody: AddReq) {
    if (!this.authService.isUserLoggedIn()) {
      this.router.navigate(['/auth/login']);
    } else {
      this.cartService.addItemToCart(addBody).subscribe({
        next: (res) => {
          Swal.fire({
            title: 'Added to Cart',
            icon: 'success',
            confirmButtonText: 'Close',
          });
        },
      });
    }
  }

  onBuyNow(itemId: number) {
    if (!this.authService.isUserLoggedIn()) {
      this.router.navigate(['/auth/login']);
    } else {
      this.router.navigate([`/checkout`]);
    }
  }
}
