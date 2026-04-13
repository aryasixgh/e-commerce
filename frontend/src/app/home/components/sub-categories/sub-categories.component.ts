import { HttpClient } from '@angular/common/http';
import { Component, Input, OnInit } from '@angular/core';
import { TaxonomyService } from '../../taxonomy.service';
import { Observable } from 'rxjs';
import { SubCategoryRes } from '../../taxonomy.models';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-sub-categories',
  imports: [AsyncPipe],
  templateUrl: './sub-categories.component.html',
  styleUrl: './sub-categories.component.css',
})
export class SubCategoriesComponent implements OnInit {
  @Input() categoryId!: number;

  subCategories$!: Observable<SubCategoryRes>;

  constructor(private taxonomyService: TaxonomyService) {}

  ngOnInit(): void {
    // throw new Error('Method not implemented.');
    this.subCategories$ = this.taxonomyService.getSubCategory(this.categoryId);
  }
}
