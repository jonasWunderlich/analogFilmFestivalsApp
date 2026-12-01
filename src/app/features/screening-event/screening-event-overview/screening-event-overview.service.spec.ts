import { TestBed } from '@angular/core/testing';
import { ScreeningEventService } from 'src/app/features/screening-event/screening-event.service';
import { provideTestEnvironment } from 'src/testing/test-providers';
import { ScreeningEventOverviewService } from './screening-event-overview.service';

describe('ScreeningEventOverviewService', () => {
  let service: ScreeningEventOverviewService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        ...provideTestEnvironment(),
        ScreeningEventService,
        ScreeningEventOverviewService,
      ],
    });
    service = TestBed.inject(ScreeningEventOverviewService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
