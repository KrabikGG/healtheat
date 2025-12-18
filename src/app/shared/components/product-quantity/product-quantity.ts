import { Component, Input } from '@angular/core';
import { ProductData } from 'shared/models/productData';
import { ShoppingCartService } from 'shared/services/shopping-cart';

@Component({
  selector: 'product-quantity',
  standalone: false,
  templateUrl: './product-quantity.html',
  styleUrl: './product-quantity.css',
})
export class ProductQuantity {
  @Input('product') product!: ProductData;
  @Input('shopping-cart') shoppingCart: any;

  constructor(private cartService: ShoppingCartService) {}

  addToCart() {
    this.cartService.addToCart(this.product);
  }

  removeFromCart(){
    this.cartService.removeFromCart(this.product);
  }

}
