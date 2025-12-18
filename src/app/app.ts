import { Component } from '@angular/core';
import { Auth } from 'shared/services/auth';
import { Router } from '@angular/router';
import { User } from 'shared/services/userService';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App {
  constructor(private userService: User, private auth: Auth, router: Router) {
    auth.user$.subscribe(user => {
      if (!user) return;
      userService.save(user); 
      let returnUrl = localStorage.getItem('returnUrl');
      if (!returnUrl) return; 
      localStorage.removeItem('returnUrl');
      router.navigateByUrl(returnUrl);
    });
  }
}
