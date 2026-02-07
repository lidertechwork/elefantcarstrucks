import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MotoresTaller } from './motores-taller';

describe('MotoresTaller', () => {
  let component: MotoresTaller;
  let fixture: ComponentFixture<MotoresTaller>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MotoresTaller]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MotoresTaller);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
