import { TestBed } from '@angular/core/testing';
import { CinemaService } from 'src/app/features/cinema/cinema.service';
import { provideTestEnvironment } from 'src/testing/test-providers';
import { CinemaOverviewService } from './cinema-overview.service';

describe('CinemaOverviewService', () => {
  let service: CinemaOverviewService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        ...provideTestEnvironment(),
        CinemaService,
        CinemaOverviewService,
      ],
    });
    service = TestBed.inject(CinemaOverviewService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
