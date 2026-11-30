import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AuditoriumFormComponent } from './auditorium-form.component';

describe('AuditoriumFormComponent', () => {
  let component: AuditoriumFormComponent;
  let fixture: ComponentFixture<AuditoriumFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AuditoriumFormComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AuditoriumFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should not emit submitEvent when form is invalid (title empty)', async () => {
    const emitted: unknown[] = [];
    component.submitEvent.subscribe((v) => emitted.push(v));

    const form = fixture.nativeElement.querySelector('form');
    form.dispatchEvent(new Event('submit'));
    await fixture.whenStable();
    fixture.detectChanges();

    expect(emitted.length).toBe(0);
  });

  it('should emit submitEvent when form is valid', async () => {
    const emitted: unknown[] = [];
    component.submitEvent.subscribe((v) => emitted.push(v));

    // Fill required title field
    const titleInput: HTMLInputElement =
      fixture.nativeElement.querySelector('#title');
    titleInput.value = 'Saal 1';
    titleInput.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    const form = fixture.nativeElement.querySelector('form');
    form.dispatchEvent(new Event('submit'));
    await fixture.whenStable();
    fixture.detectChanges();

    expect(emitted.length).toBe(1);
    expect((emitted[0] as { title: string }).title).toBe('Saal 1');
  });

  it('should show title error message after touching invalid title', async () => {
    const titleInput: HTMLInputElement =
      fixture.nativeElement.querySelector('#title');
    titleInput.dispatchEvent(new Event('focus'));
    titleInput.dispatchEvent(new Event('blur'));
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    const errorEl = fixture.nativeElement.querySelector('[role="alert"]');
    expect(errorEl).toBeTruthy();
    expect(errorEl.textContent).toContain('Title is required');
  });
});
