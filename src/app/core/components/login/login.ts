import { Auth } from 'shared/services/auth';
import { Component } from '@angular/core';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  constructor(private auth: Auth) {
  }
  
  login(){
    this.auth.login();
  }
}
