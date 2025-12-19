import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AdminOrders } from './admin-orders';
import { Order } from 'shared/services/order';
import { of } from 'rxjs';

describe('AdminOrders', () => {
  let component: AdminOrders;
  let fixture: ComponentFixture<AdminOrders>;

  const orderServiceMock = {
    getOrders: () => of([])
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AdminOrders ],
      providers: [
        { provide: Order, useValue: orderServiceMock }
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminOrders);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});