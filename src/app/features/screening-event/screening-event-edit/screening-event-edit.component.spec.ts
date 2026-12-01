import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ScreeningEventService } from 'src/app/features/screening-event/screening-event.service';
import { provideTestEnvironment } from 'src/testing/test-providers';
import { ScreeningEventEditComponent } from './screening-event-edit.component';

describe('ScreeningEventEditComponent', () => {
  let component: ScreeningEventEditComponent;
  let fixture: ComponentFixture<ScreeningEventEditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ScreeningEventEditComponent],
      providers: [...provideTestEnvironment(), ScreeningEventService],
    }).compileComponents();

    fixture = TestBed.createComponent(ScreeningEventEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
