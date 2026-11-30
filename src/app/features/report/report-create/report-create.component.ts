import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ReportCreate } from 'src/app/core/_models/report';
import { ReportFormComponent } from '../report-form/report-form.component';
import { ReportService } from '../report.service';
import { ReportCreateFacadeService } from './report-create.service';

@Component({
  selector: 'app-report-create',
  templateUrl: './report-create.component.html',
  styleUrls: ['./report-create.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [ReportCreateFacadeService],
  imports: [ReportFormComponent],
})
export class ReportCreateComponent {
  private readonly service = inject(ReportService);

  create(report: ReportCreate) {
    this.service.create(report);
  }
}
