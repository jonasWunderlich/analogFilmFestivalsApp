import {
  Combobox,
  ComboboxPopup,
  ComboboxWidget,
} from '@angular/aria/combobox';
import { Listbox, Option } from '@angular/aria/listbox';
import { OverlayModule } from '@angular/cdk/overlay';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  model,
  signal,
  viewChild,
} from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';
import { FieldControl } from '../field-control';
import { FieldErrorsComponent } from '../field-errors/field-errors.component';
import { FieldOption } from '../field-option';

/**
 * Single select built on the WAI-ARIA "select-only combobox" pattern from
 * `@angular/aria` (combobox + listbox), so it is fully keyboard operable
 * (arrows, Home/End, typeahead, Enter/Space, Escape).
 */
@Component({
  selector: 'app-select-field',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    Combobox,
    ComboboxPopup,
    ComboboxWidget,
    Listbox,
    Option,
    OverlayModule,
    FieldErrorsComponent,
  ],
  templateUrl: './select-field.component.html',
  styleUrls: ['../field.scss', '../multi-select/multi-select.component.scss'],
})
export class SelectFieldComponent<T extends string = string>
  extends FieldControl
  implements FormValueControl<T>
{
  readonly value = model.required<T>();
  readonly options = input<readonly FieldOption<T>[]>([]);
  readonly placeholder = input('Bitte wählen');

  readonly popupExpanded = signal(false);

  private readonly combobox = viewChild(Combobox);

  /** The listbox works with arrays, the form field with a single value. */
  protected readonly listboxValue = computed(() => {
    const value = this.value();
    return value === undefined || value === null || value === '' ? [] : [value];
  });

  readonly selectedOption = computed(() =>
    this.options().find((option) => option.id === this.value()),
  );

  readonly displayValue = computed(
    () => this.selectedOption()?.label ?? this.placeholder(),
  );

  protected onListboxValueChange(values: T[]): void {
    const next = values.at(-1);
    if (next !== undefined && next !== this.value()) {
      this.value.set(next);
    }
    this.popupExpanded.set(false);
  }

  protected onFocusOut(event: FocusEvent): void {
    const host = event.currentTarget as HTMLElement;
    if (!host.contains(event.relatedTarget as Node | null)) {
      this.markAsTouched();
    }
  }

  focus(options?: FocusOptions): void {
    this.combobox()?.element.focus(options);
  }
}
