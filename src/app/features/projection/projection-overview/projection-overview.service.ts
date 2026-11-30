import { Injectable, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { first } from 'rxjs';
import { updateCinemasOnMap } from 'src/app/+state/cinema-store/cinema.actions';
import { selectProjections } from 'src/app/+state/projection-store/projection.selectors';
import { ProjectionService } from '../projection.service';
import { enteredProjectionOverview } from './projection-overview.actions';

@Injectable()
export class ProjectionOverviewService {
  private readonly store = inject(Store);
  private readonly common = inject(ProjectionService);

  projections$ = this.store.select(selectProjections);

  delete(id: string): void {
    this.common.delete(id);
  }

  dispatchEnter(): void {
    this.store.dispatch(enteredProjectionOverview());
    // TODO: find more elegant way to dispatch id collection
    this.projections$.pipe(first()).subscribe((projection) => {
      const cinemaRefs = projection
        .filter((projection) => projection.cinemaRef)
        .map((ev) => ev.cinemaRef && ev.cinemaRef);
      const removeDuplicates = [...new Set(cinemaRefs)] as string[];
      this.store.dispatch(updateCinemasOnMap({ ids: removeDuplicates }));
    });
  }
}
