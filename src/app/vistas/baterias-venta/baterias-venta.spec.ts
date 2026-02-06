import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BateriasVenta } from './baterias-venta';

describe('BateriasVenta', () => {
  let component: BateriasVenta;
  let fixture: ComponentFixture<BateriasVenta>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BateriasVenta]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BateriasVenta);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
