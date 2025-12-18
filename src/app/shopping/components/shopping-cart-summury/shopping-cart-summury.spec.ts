import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShoppingCartSummury } from './shopping-cart-summury';

describe('ShoppingCartSummury', () => {
  let component: ShoppingCartSummury;
  let fixture: ComponentFixture<ShoppingCartSummury>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ShoppingCartSummury]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShoppingCartSummury);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
