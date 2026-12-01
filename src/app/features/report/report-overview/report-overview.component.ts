import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PushPipe } from '@ngrx/component';
import { Report } from 'src/app/core/_models/report';
import { OverviewListActionsComponent } from '../../../shared/view/overview-list-actions/overview-list-actions.component';
import { ReportOverviewService } from './report-overview.service';

@Component({
  selector: 'app-report-overview',
  templateUrl: './report-overview.component.html',
  styleUrls: ['./report-overview.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [ReportOverviewService],
  imports: [RouterLink, OverviewListActionsComponent, DatePipe, PushPipe],
})
export class ReportOverviewComponent {
  private readonly facade = inject(ReportOverviewService);

  reports$ = this.facade.reports$;

  constructor() {
    this.facade.dispatch();
  }

  public delete(id: string) {
    this.facade.delete(id);
  }

  public trackByReportId(index: number, item: Report): string {
    return item.id;
  }
}
