import { Injectable } from '@angular/core';
import { AuditoriumCreate } from 'src/app/core/_models/auditorium';
import { AuditoriumService } from '../auditorium.service';

@Injectable()
export class AuditoriumCreateFacadeService {
  constructor(private readonly common: AuditoriumService) {}

  create(auditorium: AuditoriumCreate): void {
    this.common.create(auditorium);
  }
}
