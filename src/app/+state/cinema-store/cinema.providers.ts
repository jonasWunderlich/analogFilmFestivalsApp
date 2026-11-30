import { makeEnvironmentProviders } from '@angular/core';
import { provideEffects } from '@ngrx/effects';
import { provideState } from '@ngrx/store';
import { CinemaEffects } from './cinema.effects';
import * as fromCinema from './cinema.reducer';

export function provideCinemaStore() {
  return makeEnvironmentProviders([
    provideState(fromCinema.cinemaFeatureKey, fromCinema.reducer),
    provideEffects(CinemaEffects),
  ]);
}
