import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProjectionService } from 'src/app/features/projection/projection.service';
import { provideTestEnvironment } from 'src/testing/test-providers';
import { ProjectionEditComponent } from './projection-edit.component';

describe('ProjectionEditComponent', () => {
  let component: ProjectionEditComponent;
  let fixture: ComponentFixture<ProjectionEditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectionEditComponent],
      providers: [...provideTestEnvironment(), ProjectionService],
    }).compileComponents();

    fixture = TestBed.createComponent(ProjectionEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
