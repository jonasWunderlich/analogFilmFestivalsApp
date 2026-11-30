import { TestBed } from '@angular/core/testing';
import { provideTestEnvironment } from 'src/testing/test-providers';
import { ScreeningEventService } from './screening-event.service';

describe('ScreeningEventService', () => {
  let service: ScreeningEventService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [...provideTestEnvironment(), ScreeningEventService],
    });
    service = TestBed.inject(ScreeningEventService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
