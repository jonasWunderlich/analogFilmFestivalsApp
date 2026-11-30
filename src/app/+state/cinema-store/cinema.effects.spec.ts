import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { Action } from '@ngrx/store';
import { EMPTY, Observable } from 'rxjs';

import { CinemaEffects } from './cinema.effects';

describe('CinemaEffects', () => {
  let actions$: Observable<Action> = EMPTY;
  let effects: CinemaEffects;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [CinemaEffects, provideMockActions(() => actions$)],
    });

    effects = TestBed.inject(CinemaEffects);
  });

  it('should be created', () => {
    expect(effects).toBeTruthy();
  });
});
