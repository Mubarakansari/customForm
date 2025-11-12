import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Lms } from './lms';

describe('Lms', () => {
  let component: Lms;
  let fixture: ComponentFixture<Lms>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Lms]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Lms);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
