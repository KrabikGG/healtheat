import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductFilter } from './product-filter';
import { Category } from 'shared/services/category';
import { of } from 'rxjs';

describe('ProductFilter', () => {
  let component: ProductFilter;
  let fixture: ComponentFixture<ProductFilter>;

  const categoryServiceMock = {
    getAll: () => of([]) // Повертаємо пустий масив категорій
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProductFilter],
      providers: [
        { provide: Category, useValue: categoryServiceMock } // Підміна
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductFilter);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});