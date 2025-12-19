import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MyOrders } from './my-orders';
import { Auth } from 'shared/services/auth';
import { Order } from 'shared/services/order';
import { of } from 'rxjs';

describe('MyOrdersComponent', () => {
  let component: MyOrders;
  let fixture: ComponentFixture<MyOrders>;

  const authMock = {
    user$: of({ uid: 'test-user-id' })
  };

  const orderServiceMock = {
    getOrdersByUser: () => of([])
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MyOrders ],
      providers: [
        { provide: Auth, useValue: authMock },
        { provide: Order, useValue: orderServiceMock }
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MyOrders);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });
});