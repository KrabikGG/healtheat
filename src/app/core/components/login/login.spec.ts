import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Login } from './login';
import { Auth } from 'shared/services/auth';
import { of } from 'rxjs';

describe('Login', () => {
  let component: Login;
  let fixture: ComponentFixture<Login>;

  const authMock = {
    login: jasmine.createSpy('login')
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Login ],
      providers: [
        { provide: Auth, useValue: authMock }
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Login);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});