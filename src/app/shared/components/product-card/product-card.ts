
import { Component, Input } from '@angular/core';
import { ProductData } from 'shared/models/productData';
import { ShoppingCartService } from 'shared/services/shopping-cart';
import { ShoppingCartData } from 'shared/models/shopping-cart-data';

@Component({
  selector: 'product-card',
  standalone: false,
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {
  @Input('product') product!: ProductData;
  @Input('show-actions') showActions: boolean = true;
  @Input('shopping-cart') shoppingCart!: ShoppingCartData;

  constructor(private cartService: ShoppingCartService) {}

  addToCart() {
    this.cartService.addToCart(this.product);
  }

}
