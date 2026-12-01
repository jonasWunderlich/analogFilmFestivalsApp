import { TestBed } from '@angular/core/testing';
import { ReportService } from 'src/app/features/report/report.service';
import { provideTestEnvironment } from 'src/testing/test-providers';
import { ReportEditService } from './report-edit.service';

describe('ReportEditService', () => {
  let service: ReportEditService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        ...provideTestEnvironment(),
        ReportService,
        ReportEditService,
      ],
    });
    service = TestBed.inject(ReportEditService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
