import { TestBed } from '@angular/core/testing';

import { provideTestEnvironment } from 'src/testing/test-providers';
import { PositionstackService } from './positionstack.service';

describe('PositionstackService', () => {
  let service: PositionstackService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [...provideTestEnvironment(), PositionstackService],
    });
    service = TestBed.inject(PositionstackService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
