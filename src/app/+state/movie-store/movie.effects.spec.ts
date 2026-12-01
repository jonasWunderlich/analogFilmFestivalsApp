import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { Action } from '@ngrx/store';
import { EMPTY, Observable } from 'rxjs';

import { provideTestEnvironment } from 'src/testing/test-providers';
import { MovieEffects } from './movie.effects';

describe('MovieEffects', () => {
  const actions$: Observable<Action> = EMPTY;
  let effects: MovieEffects;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        ...provideTestEnvironment(),
        MovieEffects,
        provideMockActions(() => actions$),
      ],
    });

    effects = TestBed.inject(MovieEffects);
  });

  it('should be created', () => {
    expect(effects).toBeTruthy();
  });
});
