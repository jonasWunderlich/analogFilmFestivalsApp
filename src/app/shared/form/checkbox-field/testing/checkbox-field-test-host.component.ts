import { Component, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { CheckboxFieldComponent } from '../checkbox-field.component';

/** Test host that binds the control to a Signal Forms field. */
@Component({
  imports: [FormField, CheckboxFieldComponent],
  selector: 'app-checkbox-field-test-host',
  templateUrl: './checkbox-field-test-host.component.html',
})
export class CheckboxFieldTestHostComponent {
  readonly model = signal({ black: false });
  readonly f = form(this.model);
}
