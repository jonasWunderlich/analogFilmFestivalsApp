import { TestBed } from '@angular/core/testing';
import { CinemaService } from 'src/app/features/cinema/cinema.service';
import { provideTestEnvironment } from 'src/testing/test-providers';
import { CinemaDetailsService } from './cinema-details.service';

describe('CinemaDetailsService', () => {
  let service: CinemaDetailsService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        ...provideTestEnvironment(),
        CinemaService,
        CinemaDetailsService,
      ],
    });
    service = TestBed.inject(CinemaDetailsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
