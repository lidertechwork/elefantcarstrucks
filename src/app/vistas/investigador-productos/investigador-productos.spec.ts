import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InvestigadorProductos } from './investigador-productos';

describe('InvestigadorProductos', () => {
  let component: InvestigadorProductos;
  let fixture: ComponentFixture<InvestigadorProductos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InvestigadorProductos]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InvestigadorProductos);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
