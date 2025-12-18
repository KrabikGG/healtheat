import { Injectable } from '@angular/core';
import { Database, ref, update, objectVal } from '@angular/fire/database';
import { User as FirebaseUser } from '@angular/fire/auth';
import { Observable } from 'rxjs';
import { AppUser } from 'shared/models/app-user';

@Injectable({
  providedIn: 'root'
})
export class User { 

  constructor(private db: Database) {}

  save(user: FirebaseUser) {
      update(ref(this.db, '/user/' + user.uid), { 
        name: user.displayName,
        email: user.email
      });
  }

  get(uid: string): Observable<AppUser | null> {
      const userRef = ref(this.db, '/user/' + uid); 
      return objectVal<AppUser>(userRef);
  }
}