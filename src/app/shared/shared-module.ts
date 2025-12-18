import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { provideFirebaseApp } from '@angular/fire/app';
import { provideAuth } from '@angular/fire/auth';
import { provideDatabase } from '@angular/fire/database';
import { environment } from 'environments/environment';
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getDatabase } from 'firebase/database';

import { ProductCard } from './components/product-card/product-card';
import { ProductQuantity } from './components/product-quantity/product-quantity';
import { AuthGuard } from './services/auth-guard';
import { ShoppingCartService } from './services/shopping-cart';
import { Auth } from './services/auth';
import { FormsModule } from '@angular/forms';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';



@NgModule({
  declarations: [
    ProductCard,
    ProductQuantity,
  ],
  exports: [
    CommonModule,
    ProductCard,
    ProductQuantity,
    FormsModule,
    NgbModule
  ],
  imports: [
    CommonModule,
    FormsModule,
    NgbModule
  ],
  providers: [
    AuthGuard,
    Auth,
    ShoppingCartService,
    provideFirebaseApp(() => initializeApp(environment.firebase)),
    provideAuth(() => getAuth()),
    provideDatabase(() => getDatabase())
  ],
})
export class SharedModule { }
