import { TestBed } from '@angular/core/testing';
import { provideTestEnvironment } from 'src/testing/test-providers';
import { AnalogKinoBackendService } from './analog-kino-http.service';

describe('AnalogKinoBackendService', () => {
  let service: AnalogKinoBackendService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [...provideTestEnvironment(), AnalogKinoBackendService],
    });
    service = TestBed.inject(AnalogKinoBackendService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
