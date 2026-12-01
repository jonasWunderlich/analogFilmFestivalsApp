import { Component, signal } from '@angular/core';
import { form, FormField, min } from '@angular/forms/signals';
import { NumberFieldComponent } from '../number-field.component';

/** Test host that binds the control to a Signal Forms field. */
@Component({
  imports: [FormField, NumberFieldComponent],
  selector: 'app-number-field-test-host',
  templateUrl: './number-field-test-host.component.html',
})
export class NumberFieldTestHostComponent {
  readonly model = signal({ seats: 100 });
  readonly f = form(this.model, (p) => min(p.seats, 1));
}
