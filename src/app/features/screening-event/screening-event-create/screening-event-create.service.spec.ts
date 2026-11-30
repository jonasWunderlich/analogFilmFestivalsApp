import { TestBed } from '@angular/core/testing';
import { ScreeningEventService } from 'src/app/features/screening-event/screening-event.service';
import { provideTestEnvironment } from 'src/testing/test-providers';
import { ScreeningEventCreateService } from './screening-event-create.service';

describe('ScreeningEventCreateService', () => {
  let service: ScreeningEventCreateService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        ...provideTestEnvironment(),
        ScreeningEventService,
        ScreeningEventCreateService,
      ],
    });
    service = TestBed.inject(ScreeningEventCreateService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
