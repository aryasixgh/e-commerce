import { Component, OnInit } from '@angular/core';
import { CheckoutService } from '../../checkout.service';
import { Observable } from 'rxjs';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { SingleOrderHistory } from '../../checkout.models';

@Component({
  selector: 'app-order-summary',
  imports: [RouterLink],
  templateUrl: './order-summary.component.html',
  styleUrl: './order-summary.component.css',
})
export class OrderSummaryComponent implements OnInit {
  orderId: number = 0;
  orderSummary!: SingleOrderHistory;
  constructor(
    private checkoutService: CheckoutService,
    private routes: ActivatedRoute,
  ) {}
  ngOnInit(): void {
    // throw new Error('Method not implemented.');
    this.orderId = parseInt(
      this.routes.snapshot.paramMap.get('orderId') as string,
    );
    this.checkoutService.orderSummary(this.orderId).subscribe({
      next: (res) => {
        this.orderSummary = res;
      },
    });
  }
}
