import { TestBed } from '@angular/core/testing';
import { Auth } from './auth';
import { Auth as FirebaseAuth } from '@angular/fire/auth';
import { User } from 'shared/services/userService';
import { Router, ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

describe('AuthService', () => {
  let service: Auth;

  const firebaseAuthMock = {
    currentUser: null,
  };

  const userServiceMock = {
    get: () => of(null),
    save: jasmine.createSpy('save')
  };

  const routerMock = {
    navigate: jasmine.createSpy('navigate')
  };

  const activatedRouteMock = {
    snapshot: {
      queryParamMap: {
        get: () => '/'
      }
    }
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        Auth,
        { provide: FirebaseAuth, useValue: firebaseAuthMock },
        { provide: User, useValue: userServiceMock },
        { provide: Router, useValue: routerMock },
        { provide: ActivatedRoute, useValue: activatedRouteMock }
      ]
    });
    service = TestBed.inject(Auth);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});