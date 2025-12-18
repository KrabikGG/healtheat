import { Injectable } from '@angular/core';
import { Database, ref, push, get, update, objectVal, remove } from '@angular/fire/database';
import { ProductData } from 'shared/models/productData';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ShoppingCartData } from 'shared/models/shopping-cart-data';

@Injectable({
  providedIn: 'root',
})

export class ShoppingCartService {
  constructor(private db: Database) {}

  async getCart(): Promise<Observable<ShoppingCartData>>{
    let cartId = await this.getOrCreateCartId();
    const cartRef = ref(this.db, '/shopping-carts/' + cartId);
    return objectVal(cartRef).pipe(
      map((x: any) => new ShoppingCartData(x?.items)) 
    );
  }

  async addToCart(product: ProductData) {
    this.updateItem(product, 1);
  }

  async removeFromCart(product: ProductData){
    this.updateItem(product, -1);
  }
  
  async clearCart(){
    let cartId = await this.getOrCreateCartId();
    const cartItemsRef = ref(this.db, '/shopping-carts/' + cartId + '/items');
    return remove(cartItemsRef);
  }

  private create() {
    const cartRef = ref(this.db, '/shopping-carts');
    return push(cartRef, {
      dateCreated: new Date().getTime()
    });
  }

  private getItem(cartId: string, productId: string) {
    return ref(this.db, '/shopping-carts/' + cartId + '/items/' + productId);
  }

  private async getOrCreateCartId(): Promise<string> {
    let cartId = localStorage.getItem('cartId');
    if(cartId) return cartId;
    let result = await this.create();
    localStorage.setItem('cartId', result.key as string);
    return result.key as string;
  }

  private async updateItem(product: ProductData, change: number){
    let cartId = await this.getOrCreateCartId();

    const itemRef = this.getItem(cartId, product.key);
    let snapshot = await get(itemRef);
    let item = snapshot.val(); 
    let quantity = (item?.quantity || 0) + change 
    if (quantity === 0) remove(itemRef);
    else await update(itemRef, {
      title: product.title,
      imageUrl: product.imageUrl,
      price: product.price,
      quantity: quantity
    });
  }
}
