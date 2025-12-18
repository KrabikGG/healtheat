import { ShoppingCartService } from 'shared/services/shopping-cart';
import { Injectable } from '@angular/core';
import { Database, ref, push, listVal, query, orderByChild, equalTo } from '@angular/fire/database';

@Injectable({
  providedIn: 'root',
})
export class Order {
  constructor(private db: Database, private shoppingCartService: ShoppingCartService){}

  async placeOrder(order: any){
    let result = await push(ref(this.db, '/orders'), order);
    this.shoppingCartService.clearCart();
    return result;
  }

  getOrders(){
    const ordersRef = ref(this.db, '/orders');
    return listVal(ordersRef);
  }

  getOrdersByUser(userId: string){
    const ordersRef = ref(this.db, '/orders');
    const ordersQuery = query(ordersRef, orderByChild('userId'), equalTo(userId));
    return listVal(ordersQuery);
  }
}
