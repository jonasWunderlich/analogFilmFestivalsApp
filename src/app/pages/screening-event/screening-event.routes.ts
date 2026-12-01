import { Routes } from '@angular/router';
import { ScreeningEventDetailsComponent } from 'src/app/features/screening-event/screening-event-details/screening-event-details.component';
import { ScreeningEventOverviewComponent } from 'src/app/features/screening-event/screening-event-overview/screening-event-overview.component';
import { ScreeningEventService } from 'src/app/features/screening-event/screening-event.service';

export const routes: Routes = [
  {
    path: '',
    providers: [ScreeningEventService],
    children: [
      {
        path: '',
        title: 'Events',
        component: ScreeningEventOverviewComponent,
      },
      {
        path: ':id',
        title: 'Event',
        component: ScreeningEventDetailsComponent,
      },
    ],
  },
];
