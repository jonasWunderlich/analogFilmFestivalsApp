import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CinemaService } from 'src/app/features/cinema/cinema.service';
import { provideTestEnvironment } from 'src/testing/test-providers';
import { CinemaCreateComponent } from './cinema-create.component';

describe('CinemaCreateComponent', () => {
  let component: CinemaCreateComponent;
  let fixture: ComponentFixture<CinemaCreateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CinemaCreateComponent],
      providers: [...provideTestEnvironment(), CinemaService],
    }).compileComponents();

    fixture = TestBed.createComponent(CinemaCreateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
