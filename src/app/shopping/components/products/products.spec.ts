import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Products } from './products';
import { Product } from 'shared/services/product';
import { ShoppingCartService } from 'shared/services/shopping-cart';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';
import { ShoppingCartData } from 'shared/models/shopping-cart-data';
import { NO_ERRORS_SCHEMA } from '@angular/core';

describe('ProductsComponent', () => {
  let component: Products;
  let fixture: ComponentFixture<Products>;

  const productServiceMock = {
    getAll: () => of([])
  };

  const cartServiceMock = {
    getCart: () => Promise.resolve(of(new ShoppingCartData({})))
  };

  const activatedRouteMock = {
    queryParamMap: of({ get: () => null })
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Products ],
      schemas: [ NO_ERRORS_SCHEMA ],
      providers: [
        { provide: Product, useValue: productServiceMock },
        { provide: ShoppingCartService, useValue: cartServiceMock },
        { provide: ActivatedRoute, useValue: activatedRouteMock }
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Products);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});