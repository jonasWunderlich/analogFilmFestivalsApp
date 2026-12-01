import { TestBed } from '@angular/core/testing';
import { ReportService } from 'src/app/features/report/report.service';
import { provideTestEnvironment } from 'src/testing/test-providers';
import { ReportDetailsService } from './report-details.service';

describe('ReportDetailsService', () => {
  let service: ReportDetailsService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        ...provideTestEnvironment(),
        ReportService,
        ReportDetailsService,
      ],
    });
    service = TestBed.inject(ReportDetailsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
