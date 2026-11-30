import { Injectable, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { selectActiveReport } from 'src/app/+state/report-store/report.selectors';
import { ReportCreate } from 'src/app/core/_models/report';
import { ReportService } from '../report.service';
import { enteredReportEdit } from './report-edit.actions';

@Injectable()
export class ReportEditService {
  private readonly store = inject(Store);
  private readonly common = inject(ReportService);

  activeReportId?: string;
  activeReport$ = this.store.select(selectActiveReport);

  setActiveId(id: string | undefined): void {
    if (id) {
      this.store.dispatch(enteredReportEdit({ id }));
      this.activeReportId = id;
    }
  }

  delete(id: string): void {
    this.common.delete(id);
  }

  update(item: ReportCreate): void {
    if (this.activeReportId) {
      this.common.update(this.activeReportId, item);
    }
  }
}
