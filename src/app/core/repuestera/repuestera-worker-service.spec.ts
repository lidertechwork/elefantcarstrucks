import { TestBed } from '@angular/core/testing';

import { RepuesteraWorkerService } from './repuestera-worker-service';

describe('RepuesteraWorkerService', () => {
  let service: RepuesteraWorkerService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RepuesteraWorkerService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
