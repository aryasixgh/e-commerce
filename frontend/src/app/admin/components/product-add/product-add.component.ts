import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Product, SubCategory } from '../../../products/product.models';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../../products/product.service';
import { TaxonomyService } from '../../../home/taxonomy.service';
import { Observable } from 'rxjs';
import {
  SubCategoryRes,
  SubCategoryResTwo,
} from '../../../home/taxonomy.models';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-product-add',
  imports: [CommonModule, FormsModule],
  templateUrl: './product-add.component.html',
  styleUrl: './product-add.component.css',
})
export class ProductAddComponent implements OnInit {
  productInfo!: Product;
  subCategories$!: Observable<SubCategoryResTwo>;
  selectedFile!: File;
  subCatId: number = 1;

  constructor(
    private routes: ActivatedRoute,
    private productService: ProductService,
    private taxonomyService: TaxonomyService,
    public router: Router,
  ) {}
  ngOnInit(): void {
    this.productInfo = { subCategory: {} as SubCategory } as Product;
    // throw new Error('Method not implemented.');
    this.subCategories$ = this.taxonomyService.getAllSubCategories();
    this.subCategories$.subscribe({
      next: (res) => {
        console.log('Response: ', res);
      },
      error: (err) => {
        console.error(err);
      },
    });
  }

  onFileSelected(event: any) {
    const file: File = event.target.files[0];
    if (file) {
      this.selectedFile = file;
    }
  }

  onDiscard() {
    Swal.fire({
      title: 'Confirm Action',
      icon: 'warning',
      text: 'Are unsaved changes will be discarded!',
      showCancelButton: true,
      confirmButtonText: 'Discard',
      cancelButtonText: 'Return',
    }).then((result) => {
      if (result.isConfirmed) {
        this.router.navigate(['/admin/product-dashboard']);
      }
    });
  }

  onAdd() {
    const formData = new FormData();

    formData.append('name', this.productInfo.name);
    formData.append('description', this.productInfo.description);
    formData.append('price', this.productInfo.price.toString());
    formData.append('stockQuantity', this.productInfo.stockQuantity.toString());
    formData.append('subCategoryId', this.subCatId.toString());

    if (this.selectedFile) {
      formData.append('image', this.selectedFile);
    }
    // this.productService.addProduct(formData).subscribe({
    //   next: (res) => {
    //     Swal.fire({
    //       title: 'Created Product',
    //       icon: 'success',
    //       confirmButtonText: 'Close',
    //     });
    //     this.router.navigate(['/admin/product-dashboard']);
    //   },
    //   error: (err) => {
    //     console.error('Error Creating Product: ', err);
    //   },
    // });
  }
}
