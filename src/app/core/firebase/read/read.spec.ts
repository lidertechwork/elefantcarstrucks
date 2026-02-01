import { TestBed } from '@angular/core/testing';

import { Read } from '../read';

describe('Read', () => {
  let service: Read;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Read);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
