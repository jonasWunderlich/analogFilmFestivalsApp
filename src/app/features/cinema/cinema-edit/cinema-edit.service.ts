import { Injectable, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { selectActiveCinema } from 'src/app/+state/cinema-store/cinema.selectors';
import { CinemaCreate } from 'src/app/core/_models/cinema';
import { CinemaService } from '../cinema.service';
import { enteredCinemaEdit } from './cinema-edit.actions';

@Injectable()
export class CinemaEditService {
  private readonly store = inject(Store);
  private readonly common = inject(CinemaService);

  private _activeCinemaId?: string;
  activeCinema$ = this.store.select(selectActiveCinema);

  setActiveId(id: string | undefined): void {
    if (id) {
      this.store.dispatch(enteredCinemaEdit({ id }));
      this._activeCinemaId = id;
    }
  }

  delete(id: string): void {
    this.common.delete(id);
  }

  update(item: CinemaCreate): void {
    if (this._activeCinemaId) {
      this.common.update(this._activeCinemaId, item);
    }
  }
}
