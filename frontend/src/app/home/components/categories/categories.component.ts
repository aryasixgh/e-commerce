import { Component, Input, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { CategoryRes } from '../../taxonomy.models';
import { TaxonomyService } from '../../taxonomy.service';
import { AsyncPipe } from '@angular/common';
import { SubCategoriesComponent } from '../sub-categories/sub-categories.component';

@Component({
  selector: 'app-categories',
  imports: [AsyncPipe, SubCategoriesComponent],
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.css',
})
export class CategoriesComponent implements OnInit {
  @Input() typeId!: number;

  category$!: Observable<CategoryRes>;

  constructor(private taxonomyService: TaxonomyService) {}

  ngOnInit(): void {
    // throw new Error('Method not implemented.');
    this.category$ = this.taxonomyService.getCategory(this.typeId);
  }
}
