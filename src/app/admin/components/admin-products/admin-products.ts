import { Component, OnDestroy } from '@angular/core';
import { Product as ProductService } from 'shared/services/product';
import { ProductData } from 'shared/models/productData';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-admin-products',
  templateUrl: './admin-products.html',
  styleUrls: ['./admin-products.css'],
  standalone: false
})
export class AdminProducts implements OnDestroy {
  products: ProductData[] = [];
  filteredProducts: ProductData[] = [];
  subscription: Subscription;

  page = 1;
  pageSize = 10;
  collectionSize = 0; 

  constructor(private productService: ProductService) {
    this.subscription = this.productService.getAll()
      .subscribe((products: ProductData[]) => {
        this.products = products; 
        this.filteredProducts = products;
        this.collectionSize = products.length;
      });
  }

  filter(query: string) {
    this.filteredProducts = (query) ?
      this.products.filter(p => p.title.toLowerCase().includes(query.toLowerCase())) :
      this.products;
    
    this.collectionSize = this.filteredProducts.length;
    this.page = 1; 
  }
  get productsForCurrentPage(): ProductData[] {
    return this.filteredProducts.slice(
      (this.page - 1) * this.pageSize,
      this.page * this.pageSize
    );
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}