import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductCard } from './product-card';
import { ShoppingCartService } from 'shared/services/shopping-cart';
import { ProductData } from 'shared/models/productData';

describe('ProductCard', () => {
  let component: ProductCard;
  let fixture: ComponentFixture<ProductCard>;

  const cartServiceMock = {
    addToCart: jasmine.createSpy('addToCart'),
    removeFromCart: jasmine.createSpy('removeFromCart')
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProductCard],
      providers: [
        { provide: ShoppingCartService, useValue: cartServiceMock }
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductCard);
    component = fixture.componentInstance;

    component.product = { 
      title: 'Test Product', 
      price: 10, 
      imageUrl: 'http://test.com/img.jpg', 
      key: '1', 
      category: 'bread' 
    } as ProductData;

    component.shoppingCart = { items: [], getQuantity: () => 0 } as any; 

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});