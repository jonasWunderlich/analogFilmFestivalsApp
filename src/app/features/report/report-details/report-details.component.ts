import { DatePipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  inject,
} from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PushPipe } from '@ngrx/component';
import { MovieListComponent } from '../../../shared/view/movie-list/movie-list.component';
import { OverviewListActionsComponent } from '../../../shared/view/overview-list-actions/overview-list-actions.component';
import { ProjectionListComponent } from '../../../shared/view/projection-list/projection-list.component';
import { ReportDetailsService } from './report-details.service';

@Component({
  selector: 'app-report-details',
  templateUrl: './report-details.component.html',
  styleUrls: ['./report-details.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [ReportDetailsService],
  imports: [
    OverviewListActionsComponent,
    ProjectionListComponent,
    RouterLink,
    MovieListComponent,
    DatePipe,
    PushPipe,
  ],
})
export class ReportDetailsComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly facade = inject(ReportDetailsService);

  activeReport$ = this.facade.activeReport$;
  relatedMovies$ = this.facade.relatedMovies$;
  relatedCinema$ = this.facade.relatedCinema$;
  relatedEvent$ = this.facade.relatedEvent$;
  relatedProjections$ = this.facade.relatedProjections$;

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
