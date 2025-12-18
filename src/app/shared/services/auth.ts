import { Injectable, inject } from '@angular/core';
import { Auth as AngularFireAuth, authState, signInWithPopup, GoogleAuthProvider, signOut, User as FirebaseUser} from '@angular/fire/auth';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable, of } from 'rxjs';
import { AppUser } from 'shared/models/app-user';
import { User } from 'shared/services/userService';
import { switchMap } from 'rxjs/operators';


@Injectable({
  providedIn: 'root'
})
export class Auth {
  private userService: User= inject(User);;
  private auth: AngularFireAuth = inject(AngularFireAuth);
  private route: ActivatedRoute = inject(ActivatedRoute);
  private router: Router = inject(Router);
  user$: Observable<FirebaseUser | null>;

  constructor() {
    this.user$ = authState(this.auth);
  }

  login() {
    let returnUrl = this.route.snapshot.queryParamMap.get('returnUrl') || '/';
    localStorage.setItem('returnUrl', returnUrl);
    
    signInWithPopup(this.auth, new GoogleAuthProvider());
  }

  logout() {
    signOut(this.auth);
  }

  get appUser$(): Observable<AppUser | null> {
    return this.user$.pipe(
      switchMap(user => {
        if (!user) {
          return of(null); 
        }
          return this.userService.get(user.uid); 
      })
    )
  };
}