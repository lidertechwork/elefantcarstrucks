import { TestBed } from '@angular/core/testing';

import { RosoffService } from './rosoff.service';

describe('RosoffService', () => {
  let service: RosoffService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RosoffService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
