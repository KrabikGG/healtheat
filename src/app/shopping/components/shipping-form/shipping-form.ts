import { Auth } from 'shared/services/auth';
import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { ShoppingCartData } from 'shared/models/shopping-cart-data';
import { OrderData } from 'shared/models/orderData';
import { Router } from '@angular/router';
import { Order } from 'shared/services/order';

@Component({
  selector: 'shipping-form',
  standalone: false,
  templateUrl: './shipping-form.html',
  styleUrl: './shipping-form.css',
})
export class ShippingForm implements OnInit, OnDestroy{
  @Input('cart') cart!: ShoppingCartData;
  shipping: any = {}; 
  userSubscription!: Subscription;
  userId!: string;

  constructor(
    private router: Router,
    private authService: Auth,
    private orderService: Order) {};

  ngOnInit(){
    this.userSubscription = this.authService.user$.subscribe(user => this.userId = user?.uid || '');
  }

  ngOnDestroy() {
    this.userSubscription.unsubscribe();
  }

  async placeOrder() {
    let order = new OrderData(this.userId, this.shipping, this.cart);
    let result = await this.orderService.placeOrder(order);
    this.router.navigate(['/order-success', result.key]);
  }     
}
