import {
  Component,
  Input,
  OnChanges,
  OnInit,
  SimpleChanges,
} from '@angular/core';
import { ProductService } from '../../product.service';
import { AsyncPipe, CurrencyPipe, NgIf, SlicePipe } from '@angular/common';
// import { ProductCardComponent } from '../product-card/product-card.component';
import {
  BehaviorSubject,
  combineLatest,
  Observable,
  switchMap,
  tap,
} from 'rxjs';
import { Router, RouterLink } from '@angular/router';
import { RoleDirective } from '../../../core/directives/role.directive';
import Swal from 'sweetalert2';
import { SearchParams } from '../../product.models';
import { SecureHeapUsage } from 'node:crypto';
import { AddReq } from '../../../cart/cart.model';
import { CartService } from '../../../cart/cart.service';
import { AuthService } from '../../../auth/auth.service';

@Component({
  selector: 'app-products',
  imports: [AsyncPipe, RoleDirective, RouterLink, CurrencyPipe, SlicePipe],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css',
})
export class ProductsComponent implements OnChanges {
  @Input() onAdminDashboard!: boolean;
  @Input() searchParams!: SearchParams;

  private pageSubejct = new BehaviorSubject<number>(1);
  private searchSubject = new BehaviorSubject<SearchParams>({} as SearchParams);

  limit: number = 9;
  totalPages: number = 0;

  // single source of
  products$ = combineLatest([this.pageSubejct, this.searchSubject]).pipe(
    switchMap(([page, params]) => {
      return this.productService.getAllProducts(page, this.limit, params);
    }),
    tap((res) => (this.totalPages = res.data.totalPages)),
  );

  // product = {};

  constructor(
    public productService: ProductService,
    private router: Router,
    private authService: AuthService,
    private cartService: CartService,
  ) {}

  ngOnChanges(changes: SimpleChanges): void {
    // throw new Error('Method not implemented.');
    if (changes['searchParams'] && changes['searchParams'].currentValue) {
      this.searchSubject.next(changes['searchParams'].currentValue);
      this.pageSubejct.next(1);
    }
  }

  onNextPage() {
    if (this.pageSubejct.value < this.totalPages) {
      this.pageSubejct.next(this.pageSubejct.value + 1);
      // this.router.navigate(['/product']);
    }
  }

  onPreviousPage() {
    if (this.pageSubejct.value > 1) {
      this.pageSubejct.next(this.pageSubejct.value - 1);
    }
  }

  onDelete(itemId: number) {
    Swal.fire({
      title: 'Confirm Action',
      text: 'Are you sure you want to delete this',
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Confirm',
      cancelButtonText: 'Cancel',
      cancelButtonColor: 'gray',
    }).then((result) => {
      if (result.isConfirmed) {
        this.productService.deleteProduct(itemId).subscribe();
        this.pageSubejct.next(this.pageSubejct.value);
        Swal.fire({
          title: 'Deleted',
          icon: 'success',
          confirmButtonText: 'Close',
        });
      }
    });
  }

  onRestore(itemId: number) {
    Swal.fire({
      title: 'Confirm Action',
      text: 'Are you sure you want to delete this',
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Confirm',
      cancelButtonText: 'Cancel',
      cancelButtonColor: 'gray',
    }).then((result) => {
      if (result.isConfirmed) {
        const formData = new FormData();

        formData.append('restore', 'true');

        this.productService.updateProduct(itemId, formData).subscribe();
        this.pageSubejct.next(this.pageSubejct.value);

        Swal.fire({
          title: 'Restored',
          icon: 'success',
          confirmButtonText: 'Close',
        });
      }
    });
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
  onProductDetails(itemId: number) {
    this.router.navigate([`/product/item/${itemId}`]);
  }
}
