import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ShippingForm } from './shipping-form';
import { Auth } from 'shared/services/auth';
import { Order } from 'shared/services/order';
import { Router } from '@angular/router';
import { of } from 'rxjs';
import { FormsModule } from '@angular/forms';

describe('ShippingForm', () => {
  let component: ShippingForm;
  let fixture: ComponentFixture<ShippingForm>;

  const authMock = {
    user$: of({ uid: 'user1' })
  };

  const orderServiceMock = {
    placeOrder: jasmine.createSpy('placeOrder').and.returnValue(Promise.resolve({ key: 'order1' }))
  };

  const routerMock = {
    navigate: jasmine.createSpy('navigate')
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ShippingForm ],
      imports: [ FormsModule ],
      providers: [
        { provide: Auth, useValue: authMock },
        { provide: Order, useValue: orderServiceMock },
        { provide: Router, useValue: routerMock }
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShippingForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});