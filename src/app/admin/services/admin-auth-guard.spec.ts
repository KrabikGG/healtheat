import { TestBed } from '@angular/core/testing';
import { AdminAuthGuard } from './admin-auth-guard';
import { Auth } from 'shared/services/auth';
import { Router } from '@angular/router';
import { User } from 'shared/services/userService';
import { of } from 'rxjs';

describe('AdminAuthGuard', () => {
  let guard: AdminAuthGuard;

  const authMock = {
    appUser$: of({ isAdmin: true })
  };

  const routerMock = {
    navigate: jasmine.createSpy('navigate')
  };

  const userServiceMock = {};

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        AdminAuthGuard,
        { provide: Auth, useValue: authMock },
        { provide: Router, useValue: routerMock },
        { provide: User, useValue: userServiceMock }
      ]
    });
    guard = TestBed.inject(AdminAuthGuard);
  });

  it('should be created', () => {
    expect(guard).toBeTruthy();
  });
});