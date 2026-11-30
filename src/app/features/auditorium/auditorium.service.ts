import { Injectable, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { selectActiveCinema } from 'src/app/+state/cinema-store/cinema.selectors';
import { AuditoriumCreate } from 'src/app/core/_models/auditorium';
import {
  triggerAuditoriumCreation,
  triggerAuditoriumRemoval,
  triggerAuditoriumUpdate,
} from './auditorium.actions';

@Injectable()
export class AuditoriumService {
  private readonly store = inject(Store);

  cinema$ = this.store.select(selectActiveCinema);
  activeAuditoriumId?: string;

  create(auditorium: AuditoriumCreate): void {
    this.store.dispatch(triggerAuditoriumCreation(auditorium));
  }

  delete(id: string): void {
    this.store.dispatch(triggerAuditoriumRemoval(id));
  }

  update(auditorium: AuditoriumCreate): void {
    if (this.activeAuditoriumId) {
      this.store.dispatch(
        triggerAuditoriumUpdate(this.activeAuditoriumId, auditorium),
      );
    }
  }
}
