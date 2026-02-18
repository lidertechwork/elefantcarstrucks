import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Repuestera } from './repuestera';

describe('Repuestera', () => {
  let component: Repuestera;
  let fixture: ComponentFixture<Repuestera>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Repuestera]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Repuestera);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
