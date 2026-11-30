import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { Action } from '@ngrx/store';
import { EMPTY, Observable } from 'rxjs';

import { provideTestEnvironment } from 'src/testing/test-providers';
import { ReportEffects } from './report.effects';

describe('ReportEffects', () => {
  // tslint:disable-next-line
  const actions$: Observable<Action> = EMPTY;
  let effects: ReportEffects;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        ...provideTestEnvironment(),
        ReportEffects,
        provideMockActions(() => actions$),
      ],
    });

    effects = TestBed.inject(ReportEffects);
  });

  it('should be created', () => {
    expect(effects).toBeTruthy();
  });
});
