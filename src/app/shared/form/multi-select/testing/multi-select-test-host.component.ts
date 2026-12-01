import { Component, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { MultiSelectComponent } from '../multi-select.component';

/** Host component to test MultiSelectComponent bound to a signal form field. */
@Component({
  selector: 'app-multi-select-test-host',
  imports: [FormField, MultiSelectComponent],
  templateUrl: './multi-select-test-host.component.html',
})
export class MultiSelectTestHostComponent {
  options = [
    { id: 'mono', label: 'Mono' },
    { id: 'stereo', label: 'Stereo' },
    { id: '5.1', label: '5.1' },
  ];
  readonly model = signal({ sound: ['mono', 'stereo'] });
  readonly testForm = form(this.model);
}
