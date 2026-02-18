import { TestBed } from '@angular/core/testing';

import { RepuesteraStorageService } from './repuestera-storage-service';

describe('RepuesteraStorageService', () => {
  let service: RepuesteraStorageService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(RepuesteraStorageService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
