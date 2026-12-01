import { Component, signal } from '@angular/core';
import { form, FormField, maxLength } from '@angular/forms/signals';
import { TextareaFieldComponent } from '../textarea-field.component';

/** Test host that binds the control to a Signal Forms field. */
@Component({
  imports: [FormField, TextareaFieldComponent],
  selector: 'app-textarea-field-test-host',
  templateUrl: './textarea-field-test-host.component.html',
})
export class TextareaFieldTestHostComponent {
  readonly model = signal({ text: 'Hallo' });
  readonly f = form(this.model, (p) => maxLength(p.text, 10));
}
