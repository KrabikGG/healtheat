import { Component, Input } from '@angular/core';
import { ShoppingCartData } from 'shared/models/shopping-cart-data';

@Component({
  selector: 'shopping-cart-summury',
  standalone: false,
  templateUrl: './shopping-cart-summury.html',
  styleUrl: './shopping-cart-summury.css',
})
export class ShoppingCartSummury {
  @Input('cart') cart!: ShoppingCartData;
}
