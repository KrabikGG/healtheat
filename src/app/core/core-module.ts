import { NgModule } from '@angular/core';
import { BsNavbar } from './components/bs-navbar/bs-navbar';
import { Home } from './components/home/home';
import { Login } from './components/login/login';
import { RouterModule } from '@angular/router';
import { SharedModule } from 'shared/shared-module';



@NgModule({
  declarations: [
    BsNavbar,
    Home,
    Login,
  ],
  imports: [
    SharedModule,
    RouterModule.forChild([])
  ],
  exports: [
    BsNavbar,
  ]
})
export class CoreModule { }
