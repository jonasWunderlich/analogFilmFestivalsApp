import { TestBed } from '@angular/core/testing';
import { getByLabel, typeInto } from 'src/testing/form-test-helpers';
import { TextareaFieldTestHostComponent } from './testing/textarea-field-test-host.component';

describe('TextareaFieldComponent', () => {
  it('should bind value, rows and validation', () => {
    const fixture = TestBed.createComponent(TextareaFieldTestHostComponent);
    fixture.detectChanges();

    const textarea = getByLabel<HTMLTextAreaElement>(fixture, 'Text');
    expect(textarea.tagName).toBe('TEXTAREA');
    expect(textarea.rows).toBe(3);
    expect(textarea.value).toBe('Hallo');

    typeInto(textarea, 'Viel zu langer Text');
    fixture.detectChanges();

    expect(fixture.componentInstance.model().text).toBe('Viel zu langer Text');
    expect(textarea.getAttribute('aria-invalid')).toBe('true');
    expect(fixture.nativeElement.textContent).toContain(
      'Bitte höchstens 10 Zeichen eingeben.',
    );
  });
});
