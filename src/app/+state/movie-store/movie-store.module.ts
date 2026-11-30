import { NgModule } from '@angular/core';
import { EffectsModule } from '@ngrx/effects';
import { StoreModule } from '@ngrx/store';
import { AnalogKinoBackendService } from 'src/app/core/services/analog-kino-http.service';
import { MovieEffects } from './movie.effects';
import * as fromMovie from './movie.reducer';

@NgModule({
  declarations: [],
  imports: [
    StoreModule.forFeature(fromMovie.movieFeatureKey, fromMovie.reducer),
    EffectsModule.forFeature([MovieEffects]),
  ],
  providers: [AnalogKinoBackendService],
})
export class MovieStoreModule {}
