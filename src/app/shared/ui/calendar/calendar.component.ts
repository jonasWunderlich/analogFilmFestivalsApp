import {
  ChangeDetectionStrategy,
  Component,
  Input,
  ViewEncapsulation,
  inject,
} from '@angular/core';
import { Router } from '@angular/router';
import {
  CalendarOptions,
  EventInput,
  FullCalendarModule,
} from '@fullcalendar/angular';
import dayGridPlugin from '@fullcalendar/angular/daygrid';
import themePlugin from '@fullcalendar/angular/themes/classic';

@Component({
  selector: 'app-calendar',
  templateUrl: './calendar.component.html',
  styleUrls: ['./calendar.component.scss'],
  encapsulation: ViewEncapsulation.ShadowDom,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FullCalendarModule],
})
export class CalendarComponent {
  private readonly router = inject(Router);

  calendarOptions: CalendarOptions = this.getOptions();

  @Input()
  set calendarEvents(value: EventInput[] | null) {
    if (value) {
      this.calendarOptions = this.getOptions(value);
    }
  }

  private getOptions(calendarEvents: EventInput[] = []): CalendarOptions {
    return {
      plugins: [themePlugin, dayGridPlugin],
      initialView: 'dayGridMonth',
      weekends: false,
      events: calendarEvents,
      eventClick: (arg) => {
        arg.jsEvent.preventDefault();
        this.router.navigate(['event', arg.event._def.publicId]);
      },
      eventMouseEnter: (arg) => {
        // TODO: Show Popup with Information
        // console.warn('TODO', arg, arg.event._def);
      },
    };
  }
}
