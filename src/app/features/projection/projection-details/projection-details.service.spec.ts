import { TestBed } from '@angular/core/testing';
import { ProjectionService } from 'src/app/features/projection/projection.service';
import { provideTestEnvironment } from 'src/testing/test-providers';
import { ProjectionDetailsService } from './projection-details.service';

describe('ProjectionDetailsService', () => {
  let service: ProjectionDetailsService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        ...provideTestEnvironment(),
        ProjectionService,
        ProjectionDetailsService,
      ],
    });
    service = TestBed.inject(ProjectionDetailsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
