import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SuramericanaDePartes } from './suramericana-de-partes';

describe('SuramericanaDePartes', () => {
  let component: SuramericanaDePartes;
  let fixture: ComponentFixture<SuramericanaDePartes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SuramericanaDePartes]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SuramericanaDePartes);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
