import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductQuantity } from './product-quantity';

describe('ProductQuantity', () => {
  let component: ProductQuantity;
  let fixture: ComponentFixture<ProductQuantity>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProductQuantity]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductQuantity);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
