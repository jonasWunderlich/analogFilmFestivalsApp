import { TestBed } from '@angular/core/testing';

import { provideTestEnvironment } from 'src/testing/test-providers';
import { ReportService } from './report.service';

describe('ReportService', () => {
  let service: ReportService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [...provideTestEnvironment(), ReportService],
    });
    service = TestBed.inject(ReportService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
