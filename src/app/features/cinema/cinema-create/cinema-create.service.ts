import { Injectable, inject } from '@angular/core';
import { CinemaCreate } from 'src/app/core/_models/cinema';
import { CinemaService } from '../cinema.service';

@Injectable()
export class CinemaCreateFacadeService {
  private readonly common = inject(CinemaService);

  create(cinema: CinemaCreate): void {
    this.common.create(cinema);
  }
}
