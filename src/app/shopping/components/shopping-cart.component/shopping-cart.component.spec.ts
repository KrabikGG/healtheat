import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ShoppingCartComponent } from './shopping-cart.component';
import { ShoppingCartService } from 'shared/services/shopping-cart';
import { of } from 'rxjs';
import { ShoppingCartData } from 'shared/models/shopping-cart-data';

describe('ShoppingCartComponent', () => {
  let component: ShoppingCartComponent;
  let fixture: ComponentFixture<ShoppingCartComponent>;

  const cartServiceMock = {
    getCart: () => Promise.resolve(of(new ShoppingCartData({}))),
    clearCart: jasmine.createSpy('clearCart')
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ShoppingCartComponent ],
      providers: [
        { provide: ShoppingCartService, useValue: cartServiceMock }
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShoppingCartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});