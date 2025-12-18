import { Component } from '@angular/core';
import { Order } from 'shared/services/order';

@Component({
  selector: 'app-admin-orders',
  standalone: false,
  templateUrl: './admin-orders.html',
  styleUrl: './admin-orders.css',
})
export class AdminOrders {
  orders$: any;

  constructor(private orderService: Order){
    this.orders$ = orderService.getOrders();
  }
}
