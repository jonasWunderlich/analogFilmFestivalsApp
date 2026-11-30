import { Injectable, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { first } from 'rxjs';
import { updateCinemasOnMap } from 'src/app/+state/cinema-store/cinema.actions';
import { selectScreeningEvents } from 'src/app/+state/screening-event-store/screening-event.selectors';
import { ScreeningEventService } from '../screening-event.service';

@Injectable()
export class ScreeningEventOverviewService {
  private readonly store = inject(Store);
  private readonly common = inject(ScreeningEventService);

  events$ = this.store.select(selectScreeningEvents);

  delete(id: string): void {
    this.common.delete(id);
  }

  dispatch(): void {
    // TODO: find more elegant way to dispatch id collection
    this.events$.pipe(first()).subscribe((screeningEvents) => {
      const cinemaRefs = screeningEvents.map((ev) => ev.cinemaRefs).flat();
      const withoutDuplicates = [...new Set(cinemaRefs)];
      this.store.dispatch(updateCinemasOnMap({ ids: withoutDuplicates }));
    });
  }
}
