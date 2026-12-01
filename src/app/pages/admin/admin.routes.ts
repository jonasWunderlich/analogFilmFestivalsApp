import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'event',
    pathMatch: 'full',
  },
  {
    path: 'event',
    loadChildren: () =>
      import('./admin-event/admin-event.routes').then((m) => m.routes),
  },
  {
    path: 'cinema',
    loadChildren: () =>
      import('./admin-cinema/admin-cinema.routes').then((m) => m.routes),
  },
  {
    path: 'report',
    loadChildren: () =>
      import('./admin-report/admin-report.routes').then((m) => m.routes),
  },
  {
    path: 'auditorium',
    loadChildren: () =>
      import('./admin-auditorium/admin-auditorium.routes').then(
        (m) => m.routes,
      ),
  },
  {
    path: 'projection',
    loadChildren: () =>
      import('./admin-projection/admin-projection.routes').then(
        (m) => m.routes,
      ),
  },
];
