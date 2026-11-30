import { Injectable, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { Subscription, first, of } from 'rxjs';
import { updateCinemasOnMap } from 'src/app/+state/cinema-store/cinema.actions';
import { selectActiveCinema } from 'src/app/+state/cinema-store/cinema.selectors';
import { searchMoviesByQuery } from 'src/app/+state/movie-store/movie.actions';
import { selectQuerySearchedMovies } from 'src/app/+state/movie-store/movie.selectors';
import { selectActiveReport } from 'src/app/+state/report-store/report.selectors';
import { selectActiveScreeningEvent } from 'src/app/+state/screening-event-store/screening-event.selectors';
import { MOCKED_TMDB_QUERIES } from 'src/app/core/_mock/constants';
import { pickRandom } from 'src/app/core/utilities/mock-data';
import { ReportService } from '../report.service';
import { enteredReportDetails } from './report-details.actions';

@Injectable()
export class ReportDetailsService {
  private readonly store = inject(Store);
  private readonly common = inject(ReportService);

  activeReport$ = this.store.select(selectActiveReport);
  relatedMovies$ = this.store.select(selectQuerySearchedMovies);
  relatedCinema$ = this.store.select(selectActiveCinema);
  relatedEvent$ = this.store.select(selectActiveScreeningEvent);
  relatedProjections$ = of([]);
  subscription = new Subscription();

  setActiveId(id: string | undefined): void {
    if (id) {
      this.store.dispatch(enteredReportDetails({ id }));
    }
  }

  delete(id: string): void {
    this.common.delete(id);
  }

  dispatch(): void {
    // this.store.dispatch(searchMoviesByIds(MOCKED_TMDBIDS));
    this.store.dispatch(searchMoviesByQuery(pickRandom(MOCKED_TMDB_QUERIES)));
    this.activeReport$.pipe(first()).subscribe((report) => {
      // TODO: find more elegant way to dispatch id collection
      if (report?.cinemaRef) {
        this.store.dispatch(updateCinemasOnMap({ ids: [report?.cinemaRef] }));
      }
    });
  }
}
