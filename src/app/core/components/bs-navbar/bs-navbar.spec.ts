import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BsNavbar } from './bs-navbar';
import { Auth } from 'shared/services/auth';
import { ShoppingCartService } from 'shared/services/shopping-cart';
import { of } from 'rxjs';

describe('BsNavbar', () => {
  let component: BsNavbar;
  let fixture: ComponentFixture<BsNavbar>;

  const authMock = {
    appUser$: of(null),
    logout: jasmine.createSpy('logout')
  };

  const cartServiceMock = {
    getCart: () => Promise.resolve(of({ items: [] })) 
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [BsNavbar],
      providers: [
        { provide: Auth, useValue: authMock },
        { provide: ShoppingCartService, useValue: cartServiceMock }
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BsNavbar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});