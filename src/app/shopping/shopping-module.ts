import { NgModule } from '@angular/core';
import { CheckOut } from './components/check-out/check-out';
import { MyOrders } from './components/my-orders/my-orders';
import { OrderSuccess } from './components/order-success/order-success';
import { ShippingForm } from './components/shipping-form/shipping-form';
import { ShoppingCartSummury } from './components/shopping-cart-summury/shopping-cart-summury';
import { ShoppingCartComponent } from './components/shopping-cart.component/shopping-cart.component';
import { RouterModule } from '@angular/router';
import { AuthGuard } from 'shared/services/auth-guard';
import { SharedModule } from 'shared/shared-module';
import { ProductFilter } from './components/products/product-filter/product-filter';
import { Products } from './components/products/products';



@NgModule({
  declarations: [
    Products,
    ShoppingCartComponent,
    CheckOut,
    OrderSuccess,
    ProductFilter,
    ShoppingCartSummury,
    ShippingForm,
    MyOrders,
  ],
  imports: [
    SharedModule,
    RouterModule.forChild([
      { path: 'products', component: Products },
      { path: 'shopping-cart', component: ShoppingCartComponent },
      { path: 'check-out', component: CheckOut, canActivate: [AuthGuard] },
      { path: 'order-success/:id', component: OrderSuccess, canActivate: [AuthGuard] },
      { path: 'my/orders', component: MyOrders, canActivate: [AuthGuard] },
    ])
  ]
})
export class ShoppingModule { }
