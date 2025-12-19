import { TestBed } from '@angular/core/testing';
import { Category } from './category';
import { Database } from '@angular/fire/database';

describe('CategoryService', () => {
  let service: Category;
  const dbMock = {};

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        Category,
        { provide: Database, useValue: dbMock }
      ]
    });
    service = TestBed.inject(Category);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});