import { TestBed } from '@angular/core/testing';
import { ScreeningEventService } from 'src/app/features/screening-event/screening-event.service';
import { provideTestEnvironment } from 'src/testing/test-providers';
import { ScreeningEventEditService } from './screening-event-edit.service';

describe('ScreeningEventEditService', () => {
  let service: ScreeningEventEditService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        ...provideTestEnvironment(),
        ScreeningEventService,
        ScreeningEventEditService,
      ],
    });
    service = TestBed.inject(ScreeningEventEditService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
