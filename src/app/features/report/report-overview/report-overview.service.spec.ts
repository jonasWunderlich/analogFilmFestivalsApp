import { TestBed } from '@angular/core/testing';
import { ReportService } from 'src/app/features/report/report.service';
import { provideTestEnvironment } from 'src/testing/test-providers';
import { ReportOverviewService } from './report-overview.service';

describe('ReportOverviewService', () => {
  let service: ReportOverviewService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        ...provideTestEnvironment(),
        ReportService,
        ReportOverviewService,
      ],
    });
    service = TestBed.inject(ReportOverviewService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
