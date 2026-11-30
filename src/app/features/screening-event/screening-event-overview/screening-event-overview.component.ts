import { DatePipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  inject,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { CalendarOptions } from '@fullcalendar/angular';
import { PushPipe } from '@ngrx/component';
import { ScreeningEvent } from 'src/app/core/_models/screening-event';
import { CalendarComponent } from '../../../shared/ui/calendar/calendar.component';
import { OverviewListActionsComponent } from '../../../shared/view/overview-list-actions/overview-list-actions.component';
import { ScreeningEventOverviewService } from './screening-event-overview.service';

@Component({
  selector: 'app-screening-event-overview',
  templateUrl: './screening-event-overview.component.html',
  styleUrls: ['./screening-event-overview.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [ScreeningEventOverviewService],
  imports: [
    CalendarComponent,
    RouterLink,
    OverviewListActionsComponent,
    DatePipe,
    PushPipe,
  ],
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
