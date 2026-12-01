import { makeEnvironmentProviders } from '@angular/core';
import { provideEffects } from '@ngrx/effects';
import { provideState } from '@ngrx/store';
import { ReportEffects } from './report.effects';
import * as fromReport from './report.reducer';

export function provideReportStore() {
  return makeEnvironmentProviders([
    provideState(fromReport.reportFeatureKey, fromReport.reducer),
    provideEffects(ReportEffects),
  ]);
}
