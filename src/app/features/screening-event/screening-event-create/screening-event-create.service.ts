import { Injectable, inject } from '@angular/core';
import { ScreeningEventCreate } from 'src/app/core/_models/screening-event';
import { ScreeningEventService } from '../screening-event.service';

@Injectable()
export class ScreeningEventCreateService {
  private readonly common = inject(ScreeningEventService);

  create(screeningEvent: ScreeningEventCreate): void {
    this.common.create(screeningEvent);
  }
}
