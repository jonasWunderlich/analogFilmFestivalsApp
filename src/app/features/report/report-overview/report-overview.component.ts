import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Report } from 'src/app/core/_models/report';
import { ReportOverviewService } from './report-overview.service';

@Component({
  selector: 'app-report-overview',
  templateUrl: './report-overview.component.html',
  styleUrls: ['./report-overview.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [ReportOverviewService],
  standalone: false,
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
