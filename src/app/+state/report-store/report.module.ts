import { NgModule } from '@angular/core';
import { EffectsModule } from '@ngrx/effects';
import { StoreModule } from '@ngrx/store';
import { AnalogKinoBackendService } from 'src/app/core/services/analog-kino-http.service';
import { ReportEffects } from './report.effects';
import * as fromReport from './report.reducer';

@NgModule({
  declarations: [],
  imports: [
    StoreModule.forFeature(fromReport.reportFeatureKey, fromReport.reducer),
    EffectsModule.forFeature([ReportEffects]),
  ],
  providers: [AnalogKinoBackendService],
})
export class ReportStoreModule {}
