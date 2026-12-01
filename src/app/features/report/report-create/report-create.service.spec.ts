import { TestBed } from '@angular/core/testing';
import { ReportService } from 'src/app/features/report/report.service';
import { provideTestEnvironment } from 'src/testing/test-providers';
import { ReportCreateFacadeService } from './report-create.service';

describe('ReportCreateFacadeService', () => {
  let service: ReportCreateFacadeService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        ...provideTestEnvironment(),
        ReportService,
        ReportCreateFacadeService,
      ],
    });
    service = TestBed.inject(ReportCreateFacadeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
