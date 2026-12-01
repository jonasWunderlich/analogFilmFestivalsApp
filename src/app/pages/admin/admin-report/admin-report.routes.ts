import { Routes } from '@angular/router';
import { ReportCreateComponent } from 'src/app/features/report/report-create/report-create.component';
import { ReportEditComponent } from 'src/app/features/report/report-edit/report-edit.component';
import { ReportService } from 'src/app/features/report/report.service';

export const routes: Routes = [
  {
    path: '',
    providers: [ReportService],
    children: [
      {
        path: '',
        title: 'Erfahrungsbericht erstellen',
        component: ReportCreateComponent,
      },
      {
        path: ':id',
        title: 'Erfahrungsbericht bearbeiten',
        component: ReportEditComponent,
      },
    ],
  },
];
