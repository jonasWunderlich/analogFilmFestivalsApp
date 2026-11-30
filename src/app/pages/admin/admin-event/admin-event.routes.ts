import { Routes } from '@angular/router';
import { ScreeningEventCreateComponent } from 'src/app/features/screening-event/screening-event-create/screening-event-create.component';
import { ScreeningEventEditComponent } from 'src/app/features/screening-event/screening-event-edit/screening-event-edit.component';
import { ScreeningEventService } from 'src/app/features/screening-event/screening-event.service';

export const routes: Routes = [
  {
    path: '',
    providers: [ScreeningEventService],
    children: [
      {
        path: '',
        title: 'Event erstellen',
        component: ScreeningEventCreateComponent,
      },
      {
        path: ':id',
        title: 'Event bearbeiten',
        component: ScreeningEventEditComponent,
      },
    ],
  },
];
