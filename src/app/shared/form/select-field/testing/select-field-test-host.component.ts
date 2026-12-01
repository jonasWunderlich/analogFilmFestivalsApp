import { Component, signal } from '@angular/core';
import { form, FormField, required } from '@angular/forms/signals';
import { SelectFieldComponent } from '../select-field.component';

/** Test host that binds the control to a Signal Forms field. */
@Component({
  imports: [FormField, SelectFieldComponent],
  selector: 'app-select-field-test-host',
  templateUrl: './select-field-test-host.component.html',
})
export class SelectFieldTestHostComponent {
  readonly options = [
    { id: '35mm', label: '35 mm' },
    { id: '16mm', label: '16 mm' },
    { id: 'dcp', label: 'DCP', disabled: true },
  ];
  readonly model = signal({ format: '35mm' });
  readonly f = form(this.model, (p) =>
    required(p.format, { message: 'Format fehlt' }),
  );
}
