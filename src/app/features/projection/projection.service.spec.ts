import { TestBed } from '@angular/core/testing';
import { provideTestEnvironment } from 'src/testing/test-providers';
import { ProjectionService } from './projection.service';

describe('ProjectionService', () => {
  let service: ProjectionService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [...provideTestEnvironment(), ProjectionService],
    });
    service = TestBed.inject(ProjectionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
