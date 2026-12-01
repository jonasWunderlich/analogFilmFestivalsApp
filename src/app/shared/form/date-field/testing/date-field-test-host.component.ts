import { Component, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { DateFieldComponent } from '../date-field.component';

/** Test host that binds the control to a Signal Forms field. */
@Component({
  imports: [FormField, DateFieldComponent],
  selector: 'app-date-field-test-host',
  templateUrl: './date-field-test-host.component.html',
})
export class DateFieldTestHostComponent {
  readonly model = signal({ date: new Date(2026, 4, 17).toISOString() });
  readonly f = form(this.model);
}
