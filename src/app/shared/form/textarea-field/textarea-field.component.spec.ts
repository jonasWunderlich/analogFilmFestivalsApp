import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { form, FormField, maxLength } from '@angular/forms/signals';
import { getByLabel, typeInto } from 'src/testing/form-test-helpers';
import { TextareaFieldComponent } from './textarea-field.component';

@Component({
  imports: [FormField, TextareaFieldComponent],
  template: `<app-textarea-field
    label="Text"
    [rows]="3"
    [formField]="f.text"
  />`,
})
class HostComponent {
  readonly model = signal({ text: 'Hallo' });
  readonly f = form(this.model, (p) => maxLength(p.text, 10));
}

describe('TextareaFieldComponent', () => {
  it('should bind value, rows and validation', () => {
    const fixture = TestBed.createComponent(HostComponent);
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
