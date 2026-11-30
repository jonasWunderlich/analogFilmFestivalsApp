import { NgModule } from '@angular/core';
import { EffectsModule } from '@ngrx/effects';
import { StoreModule } from '@ngrx/store';
import { AnalogKinoBackendService } from 'src/app/core/services/analog-kino-http.service';
import { ProjectionEffects } from './projection.effects';
import * as fromProjection from './projection.reducer';

@NgModule({
  declarations: [],
  imports: [
    StoreModule.forFeature(
      fromProjection.projectionFeatureKey,
      fromProjection.reducer,
    ),
    EffectsModule.forFeature([ProjectionEffects]),
  ],
  providers: [AnalogKinoBackendService],
})
export class ProjectionStoreModule {}
