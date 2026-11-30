import { DatePipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  inject,
} from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PushPipe } from '@ngrx/component';
import { CinemaListComponent } from '../../../shared/view/cinema-list/cinema-list.component';
import { MovieListComponent } from '../../../shared/view/movie-list/movie-list.component';
import { OverviewListActionsComponent } from '../../../shared/view/overview-list-actions/overview-list-actions.component';
import { ProjectionListComponent } from '../../../shared/view/projection-list/projection-list.component';
import { ReportListComponent } from '../../../shared/view/report-list/report-list.component';
import { ScreeningEventDetailsService } from './screening-event-details.service';

@Component({
  selector: 'app-screening-event-details',
  templateUrl: './screening-event-details.component.html',
  styleUrls: ['./screening-event-details.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [ScreeningEventDetailsService],
  imports: [
    OverviewListActionsComponent,
    ProjectionListComponent,
    CinemaListComponent,
    MovieListComponent,
    ReportListComponent,
    DatePipe,
    PushPipe,
  ],
})
export class ScreeningEventDetailsComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly facade = inject(ScreeningEventDetailsService);

  event$ = this.facade.event$;
  cinemas$ = this.facade.relatedCinemas$;
  movies$ = this.facade.relatedMovies$;
  reports$ = this.facade.relatedReports;
  projections$ = this.facade.relatedProjections$;

  ngOnInit(): void {
    this.facade.dispatch();
    this.route.params.subscribe((params) => {
      this.facade.setActiveId(params['id']);
    });
  }

  delete(id: string): void {
    this.facade.delete(id);
  }
}
