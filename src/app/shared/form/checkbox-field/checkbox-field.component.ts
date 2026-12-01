import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  model,
  viewChild,
} from '@angular/core';
import { FormCheckboxControl } from '@angular/forms/signals';
import { FieldControl } from '../field-control';
import { FieldErrorsComponent } from '../field-errors/field-errors.component';

/** Native checkbox with its label next to it. */
@Component({
  selector: 'app-checkbox-field',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FieldErrorsComponent],
  templateUrl: './checkbox-field.component.html',
  styleUrl: './checkbox-field.component.scss',
})
export class CheckboxFieldComponent
  extends FieldControl
  implements FormCheckboxControl
{
  readonly checked = model(false);

  private readonly inputEl =
    viewChild.required<ElementRef<HTMLInputElement>>('input');

  focus(options?: FocusOptions): void {
    this.inputEl().nativeElement.focus(options);
  }
}
