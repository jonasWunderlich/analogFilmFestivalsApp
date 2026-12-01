import { Injectable, inject } from '@angular/core';
import { AuditoriumCreate } from 'src/app/core/_models/auditorium';
import { AuditoriumService } from '../auditorium.service';

@Injectable()
export class AuditoriumCreateFacadeService {
  private readonly common = inject(AuditoriumService);

  create(auditorium: AuditoriumCreate): void {
    this.common.create(auditorium);
  }
}
