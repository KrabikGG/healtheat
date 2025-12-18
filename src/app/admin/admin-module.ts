import { NgModule } from '@angular/core';
import { AdminOrders } from './components/admin-orders/admin-orders';
import { AdminProducts } from './components/admin-products/admin-products';
import { ProductForm } from './components/product-form/product-form';
import { AdminAuthGuard } from './services/admin-auth-guard';
import { SharedModule } from 'shared/shared-module';
import { RouterModule } from '@angular/router';
import { AuthGuard } from 'shared/services/auth-guard';

@NgModule({
  declarations: [
    AdminProducts,
    AdminOrders,
    ProductForm,
  ],
  imports: [
    SharedModule,
    RouterModule.forChild([
      {path: 'admin/products/new', component: ProductForm, canActivate: [AuthGuard, AdminAuthGuard]},
      {path: 'admin/products/:id', component: ProductForm, canActivate: [AuthGuard, AdminAuthGuard]},

      {path: 'admin/products', component: AdminProducts, canActivate: [AuthGuard, AdminAuthGuard]},
      {path: 'admin/orders', component: AdminOrders, canActivate: [AuthGuard, AdminAuthGuard]},
    ])
  ],
  providers: [
    AdminAuthGuard
  ]
})
export class AdminModule { }
