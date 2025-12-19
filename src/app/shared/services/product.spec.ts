import { TestBed } from '@angular/core/testing';
import { Product } from './product';
import { Database } from '@angular/fire/database';

describe('ProductService', () => {
  let service: Product;

  const dbMock = {};

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        Product,
        { provide: Database, useValue: dbMock }
      ]
    });
    service = TestBed.inject(Product);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});