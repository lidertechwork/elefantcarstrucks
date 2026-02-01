import { TestBed } from '@angular/core/testing';

import { Instancia } from './instancia';

describe('Instancia', () => {
  let service: Instancia;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Instancia);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
