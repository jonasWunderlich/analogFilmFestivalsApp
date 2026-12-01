import { Routes } from '@angular/router';
import { ReportDetailsComponent } from 'src/app/features/report/report-details/report-details.component';
import { ReportOverviewComponent } from 'src/app/features/report/report-overview/report-overview.component';
import { ReportService } from 'src/app/features/report/report.service';

export const routes: Routes = [
  {
    path: '',
    providers: [ReportService],
    children: [
      {
        path: '',
        title: 'Erfahrungsberichte',
        component: ReportOverviewComponent,
      },
      {
        path: ':id',
        title: 'Erfahrungsbericht',
        component: ReportDetailsComponent,
      },
    ],
  },
];
