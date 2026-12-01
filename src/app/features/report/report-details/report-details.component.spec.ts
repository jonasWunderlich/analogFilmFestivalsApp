import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReportService } from 'src/app/features/report/report.service';
import { provideTestEnvironment } from 'src/testing/test-providers';
import { ReportDetailsComponent } from './report-details.component';

describe('ReportDetailsComponent', () => {
  let component: ReportDetailsComponent;
  let fixture: ComponentFixture<ReportDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReportDetailsComponent],
      providers: [...provideTestEnvironment(), ReportService],
    }).compileComponents();

    fixture = TestBed.createComponent(ReportDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
