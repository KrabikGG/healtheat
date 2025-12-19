import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { Auth } from 'shared/services/auth';
import { User } from 'shared/services/userService';
import { Router } from '@angular/router';
import { of } from 'rxjs';
import { NO_ERRORS_SCHEMA } from '@angular/core';

describe('App', () => {
  const authMock = {
    user$: of(null)
  };

  const userServiceMock = {
    save: jasmine.createSpy('save')
  };

  const routerMock = {
    navigateByUrl: jasmine.createSpy('navigateByUrl')
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ App ],
      schemas: [ NO_ERRORS_SCHEMA ],
      providers: [
        { provide: Auth, useValue: authMock },
        { provide: User, useValue: userServiceMock },
        { provide: Router, useValue: routerMock }
      ]
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });
});