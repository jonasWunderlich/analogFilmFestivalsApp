import { TestBed } from '@angular/core/testing';
import { provideTestEnvironment } from 'src/testing/test-providers';
import { AuditoriumService } from './auditorium.service';

describe('AuditoriumService', () => {
  let service: AuditoriumService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [...provideTestEnvironment(), AuditoriumService],
    });
    service = TestBed.inject(AuditoriumService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
