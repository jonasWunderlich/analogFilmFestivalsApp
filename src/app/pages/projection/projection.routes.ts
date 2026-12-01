import { Routes } from '@angular/router';
import { ProjectionDetailsComponent } from 'src/app/features/projection/projection-details/projection-details.component';
import { ProjectionOverviewComponent } from 'src/app/features/projection/projection-overview/projection-overview.component';
import { ProjectionService } from 'src/app/features/projection/projection.service';

export const routes: Routes = [
  {
    path: '',
    providers: [ProjectionService],
    children: [
      {
        path: '',
        title: 'Projektionen',
        component: ProjectionOverviewComponent,
      },
      {
        path: ':id',
        title: 'Projektion',
        component: ProjectionDetailsComponent,
      },
    ],
  },
];
