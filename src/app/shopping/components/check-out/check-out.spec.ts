import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CheckOut } from './check-out';
import { ShoppingCartService } from 'shared/services/shopping-cart';
import { of } from 'rxjs';
import { ShoppingCartData } from 'shared/models/shopping-cart-data';

describe('CheckOutComponent', () => {
  let component: CheckOut;
  let fixture: ComponentFixture<CheckOut>;

  const cartServiceMock = {
    getCart: () => Promise.resolve(of(new ShoppingCartData({})))
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CheckOut ],
      providers: [
        { provide: ShoppingCartService, useValue: cartServiceMock }
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CheckOut);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });
});