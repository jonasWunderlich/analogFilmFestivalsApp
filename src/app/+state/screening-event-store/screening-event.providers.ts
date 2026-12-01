import { makeEnvironmentProviders } from '@angular/core';
import { provideEffects } from '@ngrx/effects';
import { provideState } from '@ngrx/store';
import { EventEffects } from './screening-event.effects';
import * as fromEvent from './screening-event.reducer';

export function provideScreeningEventStore() {
  return makeEnvironmentProviders([
    provideState(fromEvent.screeningEventFeatureKey, fromEvent.reducer),
    provideEffects(EventEffects),
  ]);
}
