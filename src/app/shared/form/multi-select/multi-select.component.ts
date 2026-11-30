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

/** @deprecated use {@link FieldOption} */
export type MultiSelectOption = FieldOption;

/**
 * Multi select built on `@angular/aria` (combobox + multi listbox).
 * Options are toggled with click, Enter or Space; the popup stays open.
 */
@Component({
  selector: 'app-multi-select',
  imports: [
    Combobox,
    ComboboxPopup,
    ComboboxWidget,
    Listbox,
    Option,
    OverlayModule,
    FieldErrorsComponent,
  ],
  templateUrl: './multi-select.component.html',
  styleUrls: ['../field.scss', './multi-select.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MultiSelectComponent
  extends FieldControl
  implements FormValueControl<string[]>
{
  readonly value = model<string[]>([]);

  readonly options = input<readonly FieldOption[]>([]);
  readonly placeholder = input('Bitte wählen');
  readonly maxSelected = input<number | undefined>(undefined);

  readonly popupExpanded = signal(false);

  readonly combobox = viewChild(Combobox);
  readonly listbox = viewChild(Listbox);

  readonly selectedOptions = computed(() => {
    const selected = this.value();
    return this.options().filter((option) => selected.includes(option.id));
  });

  readonly displayValue = computed(() => {
    const selected = this.selectedOptions();
    if (selected.length === 0) {
      return this.placeholder();
    }
    if (selected.length === 1) {
      return selected[0].label;
    }
    return `${selected[0].label} + ${selected.length - 1} weitere`;
  });

  readonly isMaxSelected = computed(() => {
    const max = this.maxSelected();
    return max !== undefined && this.value().length >= max;
  });

  isOptionDisabled(option: FieldOption): boolean {
    return (
      option.disabled === true ||
      (this.isMaxSelected() && !this.value().includes(option.id))
    );
  }

  scrollActiveItemIntoView(): void {
    this.listbox()?.scrollActiveItemIntoView();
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
