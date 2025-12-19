import { TestBed } from '@angular/core/testing';
import { Order } from './order';
import { Database } from '@angular/fire/database';
import { ShoppingCartService } from 'shared/services/shopping-cart';

describe('OrderService', () => {
  let service: Order;

  const dbMock = {}; 
  const cartServiceMock = {
    clearCart: jasmine.createSpy('clearCart')
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        Order,
        { provide: Database, useValue: dbMock },
        { provide: ShoppingCartService, useValue: cartServiceMock }
      ]
    });
    service = TestBed.inject(Order);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});