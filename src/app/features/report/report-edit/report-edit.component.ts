import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  inject,
} from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Report, ReportCreate } from 'src/app/core/_models/report';
import { ReportEditService } from './report-edit.service';

@Component({
  selector: 'app-report-edit',
  templateUrl: './report-edit.component.html',
  styleUrls: ['./report-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [ReportEditService],
  standalone: false,
})
export class ReportEditComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly service = inject(ReportEditService);

  report$ = this.service.activeReport$;

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      this.service.setActiveId(params['id']);
    });
  }

  update(item: ReportCreate) {
    this.service.update(item);
  }

  delete(report: Report) {
    this.service.delete(report.id);
  }
}
