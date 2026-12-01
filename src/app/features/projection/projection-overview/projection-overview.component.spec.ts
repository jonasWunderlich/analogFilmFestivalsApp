import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProjectionService } from 'src/app/features/projection/projection.service';
import { provideTestEnvironment } from 'src/testing/test-providers';
import { ProjectionOverviewComponent } from './projection-overview.component';

describe('ProjectionOverviewComponent', () => {
  let component: ProjectionOverviewComponent;
  let fixture: ComponentFixture<ProjectionOverviewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectionOverviewComponent],
      providers: [...provideTestEnvironment(), ProjectionService],
    }).compileComponents();

    fixture = TestBed.createComponent(ProjectionOverviewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
