import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ScreeningEventService } from 'src/app/features/screening-event/screening-event.service';
import { provideTestEnvironment } from 'src/testing/test-providers';
import { ScreeningEventFormComponent } from './screening-event-form.component';

describe('ScreeningEventFormComponent', () => {
  let component: ScreeningEventFormComponent;
  let fixture: ComponentFixture<ScreeningEventFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ScreeningEventFormComponent],
      providers: [...provideTestEnvironment(), ScreeningEventService],
    }).compileComponents();

    fixture = TestBed.createComponent(ScreeningEventFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
