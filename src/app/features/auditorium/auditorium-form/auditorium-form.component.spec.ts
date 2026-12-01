import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AuditoriumCreate } from 'src/app/core/_models/auditorium';
import { getByLabel, submit, typeInto } from 'src/testing/form-test-helpers';
import { AuditoriumFormComponent } from './auditorium-form.component';

describe('AuditoriumFormComponent', () => {
  let component: AuditoriumFormComponent;
  let fixture: ComponentFixture<AuditoriumFormComponent>;
  let emitted: AuditoriumCreate[];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AuditoriumFormComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AuditoriumFormComponent);
    component = fixture.componentInstance;
    emitted = [];
    component.submitEvent.subscribe((v) => emitted.push(v));
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should not emit submitEvent when form is invalid (title empty)', async () => {
    await submit(fixture);
    expect(emitted.length).toBe(0);
  });

  it('should show all errors after an invalid submit', async () => {
    await submit(fixture);
    const title = getByLabel(fixture, 'Title');
    expect(title.getAttribute('aria-invalid')).toBe('true');
    expect(fixture.nativeElement.textContent).toContain('Title is required');
  });

  it('should emit submitEvent when form is valid', async () => {
    typeInto(getByLabel(fixture, 'Title'), 'Saal 1');
    fixture.detectChanges();

    await submit(fixture);

    expect(emitted.length).toBe(1);
    expect(emitted[0].title).toBe('Saal 1');
    expect(emitted[0].seats).toBe(100);
    expect(emitted[0].sound).toEqual(['mono', 'stereo']);
  });

  it('should show title error message after touching invalid title', async () => {
    const title = getByLabel(fixture, 'Title');
    title.dispatchEvent(new Event('blur'));
    fixture.detectChanges();
    await fixture.whenStable();

    const errorId = title.getAttribute('aria-describedby');
    expect(errorId).toBeTruthy();
    const errorEl = fixture.nativeElement.querySelector(`#${errorId}`);
    expect(errorEl.textContent).toContain('Title is required');
  });

  it('should label the multi selects', () => {
    expect(getByLabel(fixture, 'Tontechnik').getAttribute('role')).toBe(
      'combobox',
    );
    expect(getByLabel(fixture, 'Projektoren').getAttribute('role')).toBe(
      'combobox',
    );
  });
});
