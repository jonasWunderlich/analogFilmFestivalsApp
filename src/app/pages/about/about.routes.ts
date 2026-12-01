import { Routes } from '@angular/router';
import { AboutComponent } from 'src/app/features/about/about.component';

export const routes: Routes = [
  {
    path: '',
    title: 'Über Uns',
    component: AboutComponent,
  },
];
