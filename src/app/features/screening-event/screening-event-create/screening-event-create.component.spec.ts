import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ScreeningEventService } from 'src/app/features/screening-event/screening-event.service';
import { provideTestEnvironment } from 'src/testing/test-providers';
import { ScreeningEventCreateComponent } from './screening-event-create.component';

describe('ScreeningEventCreateComponent', () => {
  let component: ScreeningEventCreateComponent;
  let fixture: ComponentFixture<ScreeningEventCreateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ScreeningEventCreateComponent],
      providers: [...provideTestEnvironment(), ScreeningEventService],
    }).compileComponents();

    fixture = TestBed.createComponent(ScreeningEventCreateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
