import { TestBed } from '@angular/core/testing';

import { AnalizadorProducto } from './analizador-producto';

describe('AnalizadorProducto', () => {
  let service: AnalizadorProducto;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AnalizadorProducto);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
