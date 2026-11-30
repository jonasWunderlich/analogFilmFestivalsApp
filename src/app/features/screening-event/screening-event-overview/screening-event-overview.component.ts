import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  inject,
} from '@angular/core';
import { CalendarOptions } from '@fullcalendar/angular';
import { ScreeningEvent } from 'src/app/core/_models/screening-event';
import { ScreeningEventOverviewService } from './screening-event-overview.service';

@Component({
  selector: 'app-screening-event-overview',
  templateUrl: './screening-event-overview.component.html',
  styleUrls: ['./screening-event-overview.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [ScreeningEventOverviewService],
  standalone: false,
})
export class ScreeningEventOverviewComponent implements OnInit {
  private readonly facade = inject(ScreeningEventOverviewService);

  calendarOptions: CalendarOptions = {};
  screeningEvents$ = this.facade.events$;

  ngOnInit() {
    this.facade.dispatch();
  }

  delete(id: string) {
    this.facade.delete(id);
  }

  trackByEventId(index: number, item: ScreeningEvent): string {
    return item.id;
  }
}
