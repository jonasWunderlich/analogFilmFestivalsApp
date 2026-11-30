import { Routes } from '@angular/router';
import { ProjectionCreateComponent } from 'src/app/features/projection/projection-create/projection-create.component';
import { ProjectionEditComponent } from 'src/app/features/projection/projection-edit/projection-edit.component';
import { ProjectionService } from 'src/app/features/projection/projection.service';

export const routes: Routes = [
  {
    path: '',
    providers: [ProjectionService],
    children: [
      {
        path: '',
        title: 'Projektion erstellen',
        component: ProjectionCreateComponent,
      },
      {
        path: ':id',
        title: 'Projektion bearbeiten',
        component: ProjectionEditComponent,
      },
    ],
  },
];
