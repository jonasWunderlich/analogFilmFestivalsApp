import {
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  model,
  viewChild,
} from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';
import { FieldControl } from '../field-control';
import { FieldErrorsComponent } from '../field-errors/field-errors.component';

const pad = (n: number) => String(n).padStart(2, '0');

/** ISO timestamp → `yyyy-mm-dd` in local time (what `<input type="date">` expects). */
export function isoToDateInput(iso: string | null | undefined): string {
  if (!iso) return '';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** `yyyy-mm-dd` → ISO timestamp of local midnight (same format the app stored before). */
export function dateInputToIso(value: string): string {
  if (!value) return '';
  const [year, month, day] = value.split('-').map(Number);
  return new Date(year, month - 1, day).toISOString();
}

/**
 * Date picker that reads and writes ISO strings, so the form model keeps the
 * format the backend already uses.
 */
@Component({
  selector: 'app-date-field',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FieldErrorsComponent],
  templateUrl: './date-field.component.html',
  styleUrl: './date-field.component.scss',
})
export class DateFieldComponent
  extends FieldControl
  implements FormValueControl<string>
{
  readonly value = model('');

  protected readonly inputValue = computed(() => isoToDateInput(this.value()));
  protected readonly toIso = dateInputToIso;

  private readonly inputEl =
    viewChild.required<ElementRef<HTMLInputElement>>('input');

  focus(options?: FocusOptions): void {
    this.inputEl().nativeElement.focus(options);
  }
}
