import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  inject,
} from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PushPipe } from '@ngrx/component';
import { LoadingComponent } from '../../../shared/ui/loading/loading.component';
import { OverviewListActionsComponent } from '../../../shared/view/overview-list-actions/overview-list-actions.component';
import { ProjectionListComponent } from '../../../shared/view/projection-list/projection-list.component';
import { ReportListComponent } from '../../../shared/view/report-list/report-list.component';
import { CinemaDetailsService } from './cinema-details.service';

@Component({
  selector: 'app-cinema',
  templateUrl: './cinema-details.component.html',
  styleUrls: ['./cinema-details.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [CinemaDetailsService],
  imports: [
    LoadingComponent,
    OverviewListActionsComponent,
    ProjectionListComponent,
    ReportListComponent,
    PushPipe,
  ],
})
export class CinemaDetailsComponent implements OnInit {
  private readonly facade = inject(CinemaDetailsService);
  private readonly route = inject(ActivatedRoute);

  cinema$ = this.facade.cinema$;
  projections$ = this.facade.projections$;
  reports$ = this.facade.reports$;
  events$ = this.facade.events$;
  loading$ = this.facade.loading$;

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      this.facade.setActiveId(params['id']);
    });
  }

  delete(id: string): void {
    this.facade.delete(id);
  }
}
