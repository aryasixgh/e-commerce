import { HttpClient } from '@angular/common/http';
import { Component, Input, OnInit } from '@angular/core';
import { TaxonomyService } from '../../taxonomy.service';
import { Observable } from 'rxjs';
import { SubCategoryRes } from '../../taxonomy.models';
import { AsyncPipe } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sub-categories',
  imports: [AsyncPipe],
  templateUrl: './sub-categories.component.html',
  styleUrl: './sub-categories.component.css',
})
export class SubCategoriesComponent implements OnInit {
  @Input() categoryId!: number;

  subCategories$!: Observable<SubCategoryRes>;

  constructor(
    private taxonomyService: TaxonomyService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    // throw new Error('Method not implemented.');
    this.subCategories$ = this.taxonomyService.getSubCategory(this.categoryId);
  }

  onClick(subCategoryId: number) {
    this.router.navigate(['/product/results'], {
      queryParams: { subCategoryId },
    });
  }
}
