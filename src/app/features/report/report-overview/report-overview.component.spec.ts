import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReportService } from 'src/app/features/report/report.service';
import { provideTestEnvironment } from 'src/testing/test-providers';
import { ReportOverviewComponent } from './report-overview.component';

describe('ReportOverviewComponent', () => {
  let component: ReportOverviewComponent;
  let fixture: ComponentFixture<ReportOverviewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReportOverviewComponent],
      providers: [...provideTestEnvironment(), ReportService],
    }).compileComponents();

    fixture = TestBed.createComponent(ReportOverviewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
