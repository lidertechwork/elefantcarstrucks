import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Trupper2495 } from './trupper24-95';

describe('Trupper2495', () => {
  let component: Trupper2495;
  let fixture: ComponentFixture<Trupper2495>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Trupper2495]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Trupper2495);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
