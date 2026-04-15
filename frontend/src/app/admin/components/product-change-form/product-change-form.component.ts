import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Product } from '../../../products/product.models';
import { ProductService } from '../../../products/product.service';
import { FormsModule } from '@angular/forms';
import { TaxonomyService } from '../../../home/taxonomy.service';
import { SubCategoryRes, Taxonomy } from '../../../home/taxonomy.models';
import { error } from 'node:console';
import { Observable } from 'rxjs';
import { AsyncPipe, CommonModule, JsonPipe } from '@angular/common';
import { JsonpClientBackend, withJsonpSupport } from '@angular/common/http';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-product-change-form',
  imports: [FormsModule, AsyncPipe, JsonPipe, CommonModule],
  templateUrl: './product-change-form.component.html',
  styleUrl: './product-change-form.component.css',
})
export class ProductChangeFormComponent implements OnInit {
  itemId!: number;
  subCategories$!: Observable<SubCategoryRes>;
  productInfo!: Product;
  selectedFile!: File;

  constructor(
    private routes: ActivatedRoute,
    private productService: ProductService,
    private taxonomyService: TaxonomyService,
    public router: Router,
  ) {}

  ngOnInit(): void {
    // throw new Error('Method not implemented.');
    this.itemId = parseInt(
      this.routes.snapshot.paramMap.get('productId') as string,
    );

    this.subCategories$ = this.taxonomyService.getAllSubCategories();

    this.productService.getProductDetails(this.itemId).subscribe({
      next: (res) => {
        this.productInfo = res;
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

  onEdit() {
    const formData = new FormData();

    formData.append('name', this.productInfo.name);
    formData.append('description', this.productInfo.description);
    formData.append('price', this.productInfo.price.toString());
    formData.append('stockQuantity', this.productInfo.stockQuantity.toString());
    formData.append(
      'subCategoryId',
      this.productInfo.subCategory.id.toString(),
    );

    if (this.selectedFile) {
      formData.append('image', this.selectedFile);
    }

    this.productService.updateProduct(this.itemId, formData).subscribe({
      next: (res) => {
        Swal.fire({
          title: 'Updated Information',
          icon: 'success',
          confirmButtonText: 'Close',
        });
        this.router.navigate(['/admin/product-dashboard']);
      },
      error: (err) => {
        console.error('Error updating: ', err);
      },
    });
  }
}
