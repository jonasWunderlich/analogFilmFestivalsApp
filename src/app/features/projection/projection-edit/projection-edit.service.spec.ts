import { TestBed } from '@angular/core/testing';
import { ProjectionService } from 'src/app/features/projection/projection.service';
import { provideTestEnvironment } from 'src/testing/test-providers';
import { ProjectionEditService } from './projection-edit.service';

describe('ProjectionEditService', () => {
  let service: ProjectionEditService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        ...provideTestEnvironment(),
        ProjectionService,
        ProjectionEditService,
      ],
    });
    service = TestBed.inject(ProjectionEditService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
