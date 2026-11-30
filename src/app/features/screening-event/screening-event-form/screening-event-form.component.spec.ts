import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ScreeningEventType } from 'src/app/core/_models/sceening-event-type';
import {
  ScreeningEvent,
  ScreeningEventCreate,
} from 'src/app/core/_models/screening-event';
import { getByLabel, submit, typeInto } from 'src/testing/form-test-helpers';
import { provideTestEnvironment } from 'src/testing/test-providers';
import { ScreeningEventFormComponent } from './screening-event-form.component';

describe('ScreeningEventFormComponent', () => {
  let component: ScreeningEventFormComponent;
  let fixture: ComponentFixture<ScreeningEventFormComponent>;
  let emitted: ScreeningEventCreate[];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ScreeningEventFormComponent],
      providers: provideTestEnvironment(),
    }).compileComponents();

    fixture = TestBed.createComponent(ScreeningEventFormComponent);
    component = fixture.componentInstance;
    emitted = [];
    component.submitEvent.subscribe((v) => emitted.push(v));
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should default to festival with an enabled end date', () => {
    expect(getByLabel(fixture, 'Typ').textContent).toContain('Festival');
    expect(getByLabel(fixture, 'Ende').disabled).toBe(false);
  });

  it('should disable the end date for a single screening', async () => {
    fixture.componentRef.setInput('inputValue', {
      id: 'e1',
      title: 'Special',
      start: new Date().toISOString(),
      type: ScreeningEventType.SINGLE,
      cinemaRefs: [],
    } as ScreeningEvent);
    fixture.detectChanges();

    expect(getByLabel(fixture, 'Typ').textContent).toContain('Special');
    expect(getByLabel(fixture, 'Ende').disabled).toBe(true);
  });

  it('should change the type through the select', async () => {
    const select = getByLabel<HTMLElement>(fixture, 'Typ');
    select.click();
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    const special = Array.from(
      document.querySelectorAll<HTMLElement>('[role="option"]'),
    ).find((o) => o.textContent?.includes('Special'));
    special!.click();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(getByLabel(fixture, 'Ende').disabled).toBe(true);

    typeInto(getByLabel(fixture, 'Titel'), 'Kurzfilmnacht');
    fixture.detectChanges();
    await submit(fixture);

    expect(emitted.length).toBe(1);
    expect(emitted[0].type).toBe(ScreeningEventType.SINGLE);
  });
});
