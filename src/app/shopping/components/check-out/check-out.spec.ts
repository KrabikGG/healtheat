import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';

import { CheckOut } from './check-out';

describe('CheckOutComponent', () => {
  let component: CheckOut;
  let fixture: ComponentFixture<CheckOut>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ CheckOut ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CheckOut);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });
});
