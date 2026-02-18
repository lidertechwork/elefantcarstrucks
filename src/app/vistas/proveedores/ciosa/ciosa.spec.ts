import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ciosa } from './ciosa';

describe('Ciosa', () => {
  let component: Ciosa;
  let fixture: ComponentFixture<Ciosa>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ciosa]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ciosa);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
