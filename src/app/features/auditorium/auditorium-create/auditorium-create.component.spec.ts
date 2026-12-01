import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AuditoriumService } from 'src/app/features/auditorium/auditorium.service';
import { provideTestEnvironment } from 'src/testing/test-providers';
import { AuditoriumCreateComponent } from './auditorium-create.component';

describe('AuditoriumCreateComponent', () => {
  let component: AuditoriumCreateComponent;
  let fixture: ComponentFixture<AuditoriumCreateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AuditoriumCreateComponent],
      providers: [...provideTestEnvironment(), AuditoriumService],
    }).compileComponents();

    fixture = TestBed.createComponent(AuditoriumCreateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
