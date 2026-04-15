import { Component, OnInit } from '@angular/core';
import { ProductsComponent } from '../products/products.component';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../product.service';
import { BehaviorSubject } from 'rxjs';
import { SearchParams } from '../../product.models';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AddReq } from '../../../cart/cart.model';
import { AuthService } from '../../../auth/auth.service';
import { CartService } from '../../../cart/cart.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-product-result',
  imports: [ProductsComponent, FormsModule, CommonModule],
  templateUrl: './product-result.component.html',
  styleUrl: './product-result.component.css',
})
export class ProductResultComponent implements OnInit {
  searchParamsFake: SearchParams = {} as SearchParams;
  searchParams: SearchParams = {} as SearchParams;
  constructor(
    private route: ActivatedRoute,

  ) {}
  ngOnInit(): void {
    // throw new Error('Method not implemented.');
    this.route.queryParamMap.subscribe((params) => {
      if (params.get('typeId')) {
        this.searchParamsFake.typeId = parseInt(params.get('typeId') as string);
      }
      if (params.get('subCategoryId')) {
        this.searchParamsFake.subCategoryId = parseInt(
          params.get('subCategoryId') as string,
        );
      }
      this.onFilter();
    });
  }

  onFilter() {
    console.log('Filtering');
    this.searchParams = { ...this.searchParamsFake };
    console.log(this.searchParams);
  }


}
