import { Injectable, inject } from '@angular/core';
import { Database, ref, push, listVal, objectVal, update, remove } from '@angular/fire/database';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Product {
  private db: Database = inject(Database);
  constructor() {}

  create(product: any) {
    const productsRef = ref(this.db, '/products');
    return push(productsRef, product);
  }

  getAll(): Observable<any[]> {
    const productsRef = ref(this.db, '/products');
    return listVal(productsRef, { keyField: 'key' });
  }

  get(productId: string): Observable<any> {
    const productRef = ref(this.db, '/products/' + productId);
    return objectVal(productRef);
  }

  update(producId : string, product: any) {
    const productRef = ref(this.db, '/products/' + producId);
    return update(productRef, product);
  }

  delete(productId: string) {
    const productRef = ref(this.db, '/products/' + productId);
    return remove(productRef);
  }
}
