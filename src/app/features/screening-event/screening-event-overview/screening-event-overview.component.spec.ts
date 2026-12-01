import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ScreeningEventService } from 'src/app/features/screening-event/screening-event.service';
import { provideTestEnvironment } from 'src/testing/test-providers';
import { ScreeningEventOverviewComponent } from './screening-event-overview.component';

describe('EventOverviewComponent', () => {
  let component: ScreeningEventOverviewComponent;
  let fixture: ComponentFixture<ScreeningEventOverviewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ScreeningEventOverviewComponent],
      providers: [...provideTestEnvironment(), ScreeningEventService],
    }).compileComponents();

    fixture = TestBed.createComponent(ScreeningEventOverviewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
