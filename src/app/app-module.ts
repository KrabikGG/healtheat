import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';

import { App } from './app';
import { AppRoutingModule } from './app-routing-module';
import { Login } from './core/components/login/login';
import { SharedModule } from 'shared/shared-module';
import { AdminModule } from './admin/admin-module';
import { ShoppingModule } from './shopping/shopping-module';
import { Products } from './shopping/components/products/products';
import { CoreModule } from './core/core-module';


@NgModule({
  declarations: [
    App,
  ],
  imports: [
    BrowserModule,
    SharedModule,
    ShoppingModule,
    AdminModule,
    CoreModule,
    AppRoutingModule,
    RouterModule.forRoot([
      {path: '', component: Products},
      {path: 'login', component: Login},
    ])
  ],
  providers: [],
  bootstrap: [App]
})
export class AppModule { }
