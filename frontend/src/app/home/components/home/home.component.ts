import { Component, OnDestroy, OnInit } from '@angular/core';
import { ProductsComponent } from '../../../products/components/products/products.component';
import { FormsModule } from '@angular/forms';
import { AsyncPipe, CommonModule } from '@angular/common';
import { TaxonomyService } from '../../taxonomy.service';
import { map, Observable, tap } from 'rxjs';
import { CategoryRes, TaxonomyRes } from '../../taxonomy.models';
import { CategoriesComponent } from '../categories/categories.component';
import { title } from 'node:process';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [
    ProductsComponent,
    FormsModule,
    CommonModule,
    AsyncPipe,
    CategoriesComponent,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent implements OnInit, OnDestroy {
  images = [
    {
      url: 'images/clothing.jpg',
      id: 2,
      title: 'Clothing',
      description: 'Shop for clothes',
    },
    {
      url: 'images/electronics.jpg',
      id: 1,
      title: 'Electronics',
      description: 'Shop for Electronics',
    },
    {
      url: 'images/gardening.jpg',
      id: 3,
      title: 'Gardening ',
      description: 'Shop for Gardening and home equipment',
    },
  ];

  currentIndex = 0;
  timeoutId: any;
  type$!: Observable<TaxonomyRes>;
  category$!: Observable<CategoryRes>;

  constructor(
    private taxonomyService: TaxonomyService,
    private router: Router,
  ) {}

  ngOnInit() {
    this.startTimer();
    this.type$ = this.taxonomyService.getTypes();
  }

  ngOnDestroy() {
    // Clean up timer to prevent memory leaks
    if (this.timeoutId) {
      clearInterval(this.timeoutId);
    }
  }

  getCategory(typeId: number) {
    this.category$ = this.taxonomyService.getCategory(typeId);
  }

  startTimer() {
    this.timeoutId = setInterval(() => {
      this.nextSlide();
    }, 3000); // Changes every 3 seconds
  }

  nextSlide() {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
  }

  goToType(typeId: number) {
    console.log('go to type');
    this.router.navigate(['/product/results'], {
      queryParams: { typeId: typeId },
    });
  }
}
