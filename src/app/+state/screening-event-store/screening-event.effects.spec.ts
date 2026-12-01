import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { Action } from '@ngrx/store';
import { EMPTY, Observable } from 'rxjs';

import { provideTestEnvironment } from 'src/testing/test-providers';
import { EventEffects } from './screening-event.effects';

describe('EventEffects', () => {
  // tslint:disable-next-line
  const actions$: Observable<Action> = EMPTY;
  let effects: EventEffects;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        ...provideTestEnvironment(),
        EventEffects,
        provideMockActions(() => actions$),
      ],
    });

    effects = TestBed.inject(EventEffects);
  });

  it('should be created', () => {
    expect(effects).toBeTruthy();
  });
});
