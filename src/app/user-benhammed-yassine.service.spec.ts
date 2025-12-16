import { TestBed } from '@angular/core/testing';

import { UserBenhammedYassineService } from './user-benhammed-yassine.service';

describe('UserBenhammedYassineService', () => {
  let service: UserBenhammedYassineService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UserBenhammedYassineService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

