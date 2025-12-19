import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductForm } from './product-form';
import { Category } from 'shared/services/category';
import { Product } from 'shared/services/product';
import { Database } from '@angular/fire/database';
import { ActivatedRoute, Router } from '@angular/router';
import { of } from 'rxjs';
import { FormsModule } from '@angular/forms'; 
import { NO_ERRORS_SCHEMA } from '@angular/core';

describe('ProductForm', () => {
  let component: ProductForm;
  let fixture: ComponentFixture<ProductForm>;

  const dbMock = {
    _checkNotDeleted: () => {}
  };
  
  const categoryServiceMock = {
    getAll: () => of([]) 
  };
  
  const productServiceMock = {
    create: jasmine.createSpy('create'),
    update: jasmine.createSpy('update'),
    get: () => of({}),
    delete: jasmine.createSpy('delete')
  };

  const routerMock = {
    navigate: jasmine.createSpy('navigate')
  };

  const activatedRouteMock = {
    paramMap: of({ get: () => null })
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProductForm],
      imports: [ FormsModule ], 
      schemas: [ NO_ERRORS_SCHEMA ],
      providers: [
        { provide: Database, useValue: dbMock },
        { provide: Category, useValue: categoryServiceMock },
        { provide: Product, useValue: productServiceMock },
        { provide: Router, useValue: routerMock },
        { provide: ActivatedRoute, useValue: activatedRouteMock }
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});