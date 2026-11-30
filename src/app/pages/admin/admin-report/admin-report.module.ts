import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { PushPipe } from '@ngrx/component';
import { ReportCreateComponent } from 'src/app/features/report/report-create/report-create.component';
import { ReportEditComponent } from 'src/app/features/report/report-edit/report-edit.component';
import { ReportFormComponent } from 'src/app/features/report/report-form/report-form.component';
import { ReportService } from 'src/app/features/report/report.service';
import { AdminReportRoutingModule } from './admin-report-routing.module';

@NgModule({
  declarations: [ReportCreateComponent, ReportEditComponent],
  imports: [
    CommonModule,
    AdminReportRoutingModule,
    ReportFormComponent,
    PushPipe,
  ],
  providers: [ReportService],
})
export class AdminReportModule {}
