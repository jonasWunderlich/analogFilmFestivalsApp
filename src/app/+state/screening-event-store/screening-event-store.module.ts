import { NgModule } from '@angular/core';
import { EffectsModule } from '@ngrx/effects';
import { StoreModule } from '@ngrx/store';
import { AnalogKinoBackendService } from 'src/app/core/services/analog-kino-http.service';
import { EventEffects } from './screening-event.effects';
import * as fromEvent from './screening-event.reducer';

@NgModule({
  declarations: [],
  imports: [
    StoreModule.forFeature(
      fromEvent.screeningEventFeatureKey,
      fromEvent.reducer,
    ),
    EffectsModule.forFeature([EventEffects]),
  ],
  providers: [AnalogKinoBackendService],
})
export class ScreeningEventStoreModule {}
