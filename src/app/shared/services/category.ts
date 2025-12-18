import { Injectable, inject } from '@angular/core';
import { Database, ref, listVal, query, orderByChild } from '@angular/fire/database';

@Injectable({
  providedIn: 'root',
})
export class Category {
  constructor() {}
  private db: Database = inject(Database);

  getAll(){
    const categoriesRef = ref(this.db, '/categories');
    const categoriesQuery = query(categoriesRef, orderByChild('name'));
    return listVal(categoriesQuery, { keyField: 'key' });
  }
}
