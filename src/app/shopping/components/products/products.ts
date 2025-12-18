
import { Component, OnInit } from '@angular/core';
import { Product } from 'shared/services/product';
import { ActivatedRoute } from '@angular/router';
import { ProductData } from 'shared/models/productData';
import { switchMap } from 'rxjs/operators';
import { ShoppingCartService } from 'shared/services/shopping-cart';
import { ShoppingCartData } from 'shared/models/shopping-cart-data';
import { Observable } from 'rxjs';


@Component({
  selector: 'app-products',
  standalone: false,
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products implements OnInit{
  products: ProductData[] = [];
  filteredProducts: ProductData[] = [];
  category: string | null = null;
  cart$!: Observable<ShoppingCartData>;

  constructor(
    private route: ActivatedRoute,
    private productService: Product,
    private shoppingCart: ShoppingCartService
  ) {
  }

  async ngOnInit(){
    this.cart$ = await this.shoppingCart.getCart();
    this.populateProducts();
  }

  private populateProducts(){
    this.productService
      .getAll()
      .pipe(
        switchMap(products => {
          this.products = products;
          return this.route.queryParamMap;
        })
    )
    .subscribe(params => {
      this.category = params.get('category');

      this.applyFilter();
    });
  }

  private applyFilter(){
    this.filteredProducts = (this.category) ?
    this.products.filter(p => p.category === this.category) :
    this.products;    
  }
}
