import { makeEnvironmentProviders } from '@angular/core';
import { provideEffects } from '@ngrx/effects';
import { provideState } from '@ngrx/store';
import { ProjectionEffects } from './projection.effects';
import * as fromProjection from './projection.reducer';

export function provideProjectionStore() {
  return makeEnvironmentProviders([
    provideState(fromProjection.projectionFeatureKey, fromProjection.reducer),
    provideEffects(ProjectionEffects),
  ]);
}
