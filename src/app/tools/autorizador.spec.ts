import { TestBed } from '@angular/core/testing';

import { Autorizador } from './autorizador';

describe('Autorizador', () => {
  let service: Autorizador;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Autorizador);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
