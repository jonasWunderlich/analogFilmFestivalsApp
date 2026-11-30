import { Injectable } from '@angular/core';
import { ReportCreate } from 'src/app/core/_models/report';
import { ReportService } from '../report.service';

@Injectable()
export class ReportCreateFacadeService {
  constructor(private readonly common: ReportService) {}

  create(report: ReportCreate): void {
    this.common.create(report);
  }
}
