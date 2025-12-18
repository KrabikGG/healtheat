import { Observable } from 'rxjs';
import { Component, OnInit} from '@angular/core';
import { ShoppingCartService } from 'shared/services/shopping-cart';
import { ShoppingCartData } from 'shared/models/shopping-cart-data';

@Component({
  selector: 'app-check-out',
  standalone: false,
  templateUrl: './check-out.html',
  styleUrls: ['./check-out.css']
})
export class CheckOut implements OnInit{ 
  cart$!: Observable<ShoppingCartData>;

  constructor(private shoppingCartService: ShoppingCartService){};

  async ngOnInit(){
    this.cart$ = await this.shoppingCartService.getCart();
  }
}
