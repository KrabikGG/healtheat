import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AdminProducts } from './admin-products';
import { Product } from 'shared/services/product';
import { of } from 'rxjs';
import { NO_ERRORS_SCHEMA } from '@angular/core';

describe('AdminProducts', () => {
  let component: AdminProducts;
  let fixture: ComponentFixture<AdminProducts>;

  const productServiceMock = {
    getAll: () => of([])
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AdminProducts ],
      schemas: [ NO_ERRORS_SCHEMA ],
      providers: [
        { provide: Product, useValue: productServiceMock }
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminProducts);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});