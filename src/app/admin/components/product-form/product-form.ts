import { Component, inject } from '@angular/core';
import { Category } from 'shared/services/category';
import { Observable } from 'rxjs';
import { take } from 'rxjs/operators';
import { Database, ref, listVal } from '@angular/fire/database';
import { Product } from 'shared/services/product';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-product-form',
  standalone: false,
  templateUrl: './product-form.html',
  styleUrl: './product-form.css',
})
export class ProductForm {
  db: Database = inject(Database);
  categories$: Observable<any[]>;
  product: any = {};
  id: string | null = null;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private categoryService: Category, 
    private productService: Product) 
    {
    const categoriesRef = ref(this.db, '/categories');
    this.categories$ = listVal(categoriesRef, { keyField: 'key' });

    this.route.paramMap.subscribe(params => {
      this.id = params.get('id');
      if (this.id) { this.productService.get(this.id).pipe(take(1)).subscribe(p => {if (p) this.product = p;});}
    });
  }

  save(product: any){
    if (this.id) this.productService.update(this.id, product);
    else this.productService.create(product);
    this.router.navigate(['/admin/products']);
  }

  delete(){
    if (!confirm('Ви впевнені, що хочете видалити цю позицію?')) return;
    this.productService.delete(this.id!);
    this.router.navigate(['/admin/products']);
  }
}
