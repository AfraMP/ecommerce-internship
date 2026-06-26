import { TestBed } from '@angular/core/testing';

import { HomepageSearchMsgService } from './homepage-search-msg.service';

describe('HomepageSearchMsgService', () => {
  let service: HomepageSearchMsgService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HomepageSearchMsgService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
