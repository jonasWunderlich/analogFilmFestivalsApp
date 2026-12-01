import { TestBed } from '@angular/core/testing';
import { ScreeningEventService } from 'src/app/features/screening-event/screening-event.service';
import { provideTestEnvironment } from 'src/testing/test-providers';
import { ScreeningEventDetailsService } from './screening-event-details.service';

describe('ScreeningEventDetailsService', () => {
  let service: ScreeningEventDetailsService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        ...provideTestEnvironment(),
        ScreeningEventService,
        ScreeningEventDetailsService,
      ],
    });
    service = TestBed.inject(ScreeningEventDetailsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
