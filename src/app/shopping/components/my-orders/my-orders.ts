import { Auth } from 'shared/services/auth';
import { Order} from 'shared/services/order';
import { Component } from '@angular/core';
import { switchMap } from 'rxjs/operators';

@Component({
  selector: 'app-my-orders',
  standalone: false,
  templateUrl: './my-orders.html',
  styleUrls: ['./my-orders.css']
})
export class MyOrders {
  orders$;
  
  constructor(
    private authService: Auth,
    private orderService: Order) { 

    this.orders$ = authService.user$.pipe(
      switchMap(u => orderService.getOrdersByUser(u!.uid))
    );
  }
}
