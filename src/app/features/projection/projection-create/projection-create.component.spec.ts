import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProjectionService } from 'src/app/features/projection/projection.service';
import { provideTestEnvironment } from 'src/testing/test-providers';
import { ProjectionCreateComponent } from './projection-create.component';

describe('ProjectionCreateComponent', () => {
  let component: ProjectionCreateComponent;
  let fixture: ComponentFixture<ProjectionCreateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectionCreateComponent],
      providers: [...provideTestEnvironment(), ProjectionService],
    }).compileComponents();

    fixture = TestBed.createComponent(ProjectionCreateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
