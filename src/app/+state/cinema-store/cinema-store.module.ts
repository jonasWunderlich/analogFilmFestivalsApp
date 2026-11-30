import { NgModule } from '@angular/core';
import { EffectsModule } from '@ngrx/effects';
import { StoreModule } from '@ngrx/store';
import { AnalogKinoBackendService } from 'src/app/core/services/analog-kino-http.service';
import { CinemaEffects } from './cinema.effects';
import * as fromCinema from './cinema.reducer';

@NgModule({
  declarations: [],
  imports: [
    StoreModule.forFeature(fromCinema.cinemaFeatureKey, fromCinema.reducer),
    EffectsModule.forFeature([CinemaEffects]),
  ],
  providers: [AnalogKinoBackendService],
})
export class CinemaStoreModule {}
