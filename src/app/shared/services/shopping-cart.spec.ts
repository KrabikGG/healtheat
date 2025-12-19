import { TestBed } from '@angular/core/testing';
import { ShoppingCartService } from './shopping-cart';
import { Database } from '@angular/fire/database';

describe('ShoppingCartService', () => {
  let service: ShoppingCartService;
  const dbMock = {};

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        ShoppingCartService,
        { provide: Database, useValue: dbMock }
      ]
    });
    service = TestBed.inject(ShoppingCartService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});