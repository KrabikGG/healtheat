import { Injectable } from '@angular/core';
import { Auth } from 'shared/services/auth';
import { CanActivate, Router, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router'; 
import { User } from 'shared/services/userService';
import { map } from 'rxjs/operators';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AdminAuthGuard implements CanActivate {

  constructor(private auth: Auth, private userService: User, private router: Router ) {}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<boolean> {
    return this.auth.appUser$.pipe(
      map(appUser => {
        if (appUser && appUser.isAdmin) {
          return true;
        }

        this.router.navigate(['/']);
        return false;
      })
    );
  }
}