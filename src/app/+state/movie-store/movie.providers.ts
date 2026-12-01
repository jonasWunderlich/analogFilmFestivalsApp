import { makeEnvironmentProviders } from '@angular/core';
import { provideEffects } from '@ngrx/effects';
import { provideState } from '@ngrx/store';
import { MovieEffects } from './movie.effects';
import * as fromMovie from './movie.reducer';

export function provideMovieStore() {
  return makeEnvironmentProviders([
    provideState(fromMovie.movieFeatureKey, fromMovie.reducer),
    provideEffects(MovieEffects),
  ]);
}
