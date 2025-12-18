import { Component, Input } from '@angular/core';
import { Category } from 'shared/services/category';

@Component({
  selector: 'product-filter',
  standalone: false,
  templateUrl: './product-filter.html',
  styleUrl: './product-filter.css',
})
export class ProductFilter {
  categories$ : any;
  @Input('category') category : string | null = null;

  constructor(categoryService: Category) {
    this.categories$ = categoryService.getAll();
  }
}