import { Routes } from '@angular/router';
import { CinemaDetailsComponent } from 'src/app/features/cinema/cinema-details/cinema-details.component';
import { CinemaOverviewComponent } from 'src/app/features/cinema/cinema-overview/cinema-overview.component';
import { CinemaService } from 'src/app/features/cinema/cinema.service';

export const routes: Routes = [
  {
    path: '',
    providers: [CinemaService],
    children: [
      {
        path: '',
        title: 'Kinos',
        component: CinemaOverviewComponent,
      },
      {
        path: ':id',
        title: 'Kino',
        component: CinemaDetailsComponent,
      },
    ],
  },
];
