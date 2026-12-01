import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ScreeningEventService } from 'src/app/features/screening-event/screening-event.service';
import { provideTestEnvironment } from 'src/testing/test-providers';
import { ScreeningEventDetailsComponent } from './screening-event-details.component';

describe('ScreeningEventDetailsComponent', () => {
  let component: ScreeningEventDetailsComponent;
  let fixture: ComponentFixture<ScreeningEventDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ScreeningEventDetailsComponent],
      providers: [...provideTestEnvironment(), ScreeningEventService],
    }).compileComponents();

    fixture = TestBed.createComponent(ScreeningEventDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
