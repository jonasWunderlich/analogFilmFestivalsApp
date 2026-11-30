import { Routes } from '@angular/router';
import { CinemaCreateComponent } from 'src/app/features/cinema/cinema-create/cinema-create.component';
import { CinemaEditComponent } from 'src/app/features/cinema/cinema-edit/cinema-edit.component';
import { CinemaService } from 'src/app/features/cinema/cinema.service';

export const routes: Routes = [
  {
    path: '',
    providers: [CinemaService],
    children: [
      {
        path: '',
        title: 'Kino erstellen',
        component: CinemaCreateComponent,
      },
      {
        path: ':id',
        title: 'Kino bearbeiten',
        component: CinemaEditComponent,
        // TODO: Disable navigation if form has unsaved changes
        // canDeactivate: [(comp: CinemaEditComponent) => ...]
      },
    ],
  },
];
