import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DynamicCustomerForm } from './dynamic-customer-form';

describe('DynamicCustomerForm', () => {
  let component: DynamicCustomerForm;
  let fixture: ComponentFixture<DynamicCustomerForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DynamicCustomerForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DynamicCustomerForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
