import { TestBed } from '@angular/core/testing';
import { CinemaService } from 'src/app/features/cinema/cinema.service';
import { provideTestEnvironment } from 'src/testing/test-providers';
import { CinemaEditService } from './cinema-edit.service';

describe('CinemaEditService', () => {
  let service: CinemaEditService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        ...provideTestEnvironment(),
        CinemaService,
        CinemaEditService,
      ],
    });
    service = TestBed.inject(CinemaEditService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
