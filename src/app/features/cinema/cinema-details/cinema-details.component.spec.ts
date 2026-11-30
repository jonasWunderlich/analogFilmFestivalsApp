import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CinemaService } from 'src/app/features/cinema/cinema.service';
import { provideTestEnvironment } from 'src/testing/test-providers';
import { CinemaDetailsComponent } from './cinema-details.component';

describe('CinemaDetailsComponent', () => {
  let component: CinemaDetailsComponent;
  let fixture: ComponentFixture<CinemaDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CinemaDetailsComponent],
      providers: [...provideTestEnvironment(), CinemaService],
    }).compileComponents();

    fixture = TestBed.createComponent(CinemaDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
