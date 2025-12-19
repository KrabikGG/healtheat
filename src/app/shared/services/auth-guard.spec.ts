import { TestBed } from '@angular/core/testing';
import { AuthGuard } from 'shared/services/auth-guard';
import { Auth } from 'shared/services/auth';
import { Router } from '@angular/router';
import { of } from 'rxjs';

describe('AuthGuard', () => {
  let service: AuthGuard;

  const authMock = {
    user$: of(null)
  };

  const routerMock = {
    navigate: jasmine.createSpy('navigate')
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        AuthGuard,
        { provide: Auth, useValue: authMock },
        { provide: Router, useValue: routerMock }
      ]
    });
    service = TestBed.inject(AuthGuard);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});