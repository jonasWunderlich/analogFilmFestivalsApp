import { Component, signal } from '@angular/core';
import {
  disabled,
  form,
  FormField,
  readonly,
  required,
} from '@angular/forms/signals';
import { TextFieldComponent } from '../text-field.component';

/** Test host that binds the control to a Signal Forms field. */
@Component({
  imports: [FormField, TextFieldComponent],
  selector: 'app-text-field-test-host',
  templateUrl: './text-field-test-host.component.html',
})
export class TextFieldTestHostComponent {
  readonly model = signal({ name: '', mail: 'a@b.de', code: 'X' });
  readonly locked = signal(false);
  readonly f = form(this.model, (p) => {
    required(p.name, { message: 'Name fehlt' });
    disabled(p.mail, () => this.locked());
    readonly(p.code);
  });
}
