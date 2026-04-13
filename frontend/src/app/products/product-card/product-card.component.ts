import { Component, Input, OnInit } from '@angular/core';
import { Product } from '../product.models';
import { Router } from '@angular/router';

@Component({
  selector: 'app-product-card',
  imports: [],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.css',
})
export class ProductCardComponent implements OnInit {
  @Input() product!: Product;
  itemId: number = 1;

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.itemId = this.product.id;
  }

  onProductDetails() {
    this.router.navigate([`/product/${this.itemId}`]);
  }
}
