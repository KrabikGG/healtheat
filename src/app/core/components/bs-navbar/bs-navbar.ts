import { ShoppingCartService } from 'shared/services/shopping-cart';
import { Component, OnInit } from '@angular/core';
import { Auth } from 'shared/services/auth';
import { AppUser } from 'shared/models/app-user';
import { ShoppingCartData } from 'shared/models/shopping-cart-data';
import { Observable } from 'rxjs';

@Component({
  selector: 'bs-navbar',
  standalone: false,
  templateUrl: './bs-navbar.html',
  styleUrl: './bs-navbar.css',
})
export class BsNavbar implements OnInit {
  appUser: AppUser | null = null;
  cart$!: Observable<ShoppingCartData>;

  constructor(private auth: Auth, private shoppingCartService: ShoppingCartService) {}

  logout(){
    this.auth.logout();
  }

  async ngOnInit() {
    this.auth.appUser$.subscribe(appUser => this.appUser = appUser);

    this.cart$ = await this.shoppingCartService.getCart();

  }
}
