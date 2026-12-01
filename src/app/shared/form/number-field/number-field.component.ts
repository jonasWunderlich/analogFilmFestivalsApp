import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  input,
  model,
  viewChild,
} from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';
import { FieldControl } from '../field-control';
import { FieldErrorsComponent } from '../field-errors/field-errors.component';

/**
 * Numeric input. An empty field yields `NaN`, like Angular's native
 * number binding, so `required()` and `min()` keep working.
 */
@Component({
  selector: 'app-number-field',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FieldErrorsComponent],
  templateUrl: './number-field.component.html',
  styleUrl: './number-field.component.scss',
})
export class NumberFieldComponent
  extends FieldControl
  implements FormValueControl<number>
{
  readonly value = model(Number.NaN);
  readonly min = input<number | undefined>(undefined);
  readonly max = input<number | undefined>(undefined);
  readonly step = input<number>();

  private readonly inputEl =
    viewChild.required<ElementRef<HTMLInputElement>>('input');

  protected displayValue(): string {
    const value = this.value();
    return value === null || value === undefined || Number.isNaN(value)
      ? ''
      : String(value);
  }

  focus(options?: FocusOptions): void {
    this.inputEl().nativeElement.focus(options);
  }
}
