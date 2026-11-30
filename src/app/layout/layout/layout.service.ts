import { Injectable, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { selectCinemasOnMap } from 'src/app/+state/cinema-store/cinema.selectors';

@Injectable()
export class LayoutService {
  private readonly store = inject(Store);

  $selectedGeoData = this.store.select(selectCinemasOnMap);
}
