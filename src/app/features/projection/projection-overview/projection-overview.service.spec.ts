import { TestBed } from '@angular/core/testing';
import { ProjectionService } from 'src/app/features/projection/projection.service';
import { provideTestEnvironment } from 'src/testing/test-providers';
import { ProjectionOverviewService } from './projection-overview.service';

describe('ProjectionOverviewService', () => {
  let service: ProjectionOverviewService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        ...provideTestEnvironment(),
        ProjectionService,
        ProjectionOverviewService,
      ],
    });
    service = TestBed.inject(ProjectionOverviewService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
