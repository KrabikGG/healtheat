import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductQuantity } from './product-quantity';
import { ShoppingCartService } from 'shared/services/shopping-cart';

describe('ProductQuantity', () => {
  let component: ProductQuantity;
  let fixture: ComponentFixture<ProductQuantity>;

  const cartServiceMock = {
    addToCart: jasmine.createSpy('addToCart'),
    removeFromCart: jasmine.createSpy('removeFromCart')
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProductQuantity ],
      providers: [
        { provide: ShoppingCartService, useValue: cartServiceMock }
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductQuantity);
    component = fixture.componentInstance;

    component.shoppingCart = { 
      getQuantity: () => 0 
    };
    
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});