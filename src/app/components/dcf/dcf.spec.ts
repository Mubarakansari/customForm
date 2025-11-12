import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Dcf } from './dcf';

describe('Dcf', () => {
  let component: Dcf;
  let fixture: ComponentFixture<Dcf>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Dcf]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Dcf);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
