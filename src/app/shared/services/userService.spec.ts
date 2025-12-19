import { TestBed } from '@angular/core/testing';
import { User } from './userService';
import { Database } from '@angular/fire/database';

describe('UserService', () => {
  let service: User;

  const dbMock = {};

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        User,
        { provide: Database, useValue: dbMock }
      ]
    });
    service = TestBed.inject(User);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});