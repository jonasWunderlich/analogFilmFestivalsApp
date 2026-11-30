import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CinemaService } from 'src/app/features/cinema/cinema.service';
import { provideTestEnvironment } from 'src/testing/test-providers';
import { CinemaEditComponent } from './cinema-edit.component';

describe('CinemaEditComponent', () => {
  let component: CinemaEditComponent;
  let fixture: ComponentFixture<CinemaEditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CinemaEditComponent],
      providers: [...provideTestEnvironment(), CinemaService],
    }).compileComponents();

    fixture = TestBed.createComponent(CinemaEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
