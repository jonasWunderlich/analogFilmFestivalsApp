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

import {
  Combobox,
  ComboboxPopup,
  ComboboxWidget,
} from '@angular/aria/combobox';

import { Listbox, Option } from '@angular/aria/listbox';

import { OverlayModule } from '@angular/cdk/overlay';

export interface MultiSelectOption {
  id: string;
  label: string;
  disabled?: boolean;
}

@Component({
  selector: 'app-multi-select',
  standalone: true,
  imports: [
    Combobox,
    ComboboxPopup,
    ComboboxWidget,
    Listbox,
    Option,
    OverlayModule,
  ],
  templateUrl: './multi-select.component.html',
  styleUrl: './multi-select.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MultiSelectComponent implements FormValueControl<string[]> {
  // Signal Forms integration
  readonly value = model<string[]>([]);

  // Inputs
  readonly options = input<MultiSelectOption[]>([]);
  readonly label = input('Select options');
  readonly placeholder = input('Please select');

  readonly disabled = input(false);
  readonly required = input(false);
  readonly invalid = input(false);
  readonly touched = input(false);

  readonly maxSelected = input<number | undefined>(undefined);

  // Combobox state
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

    return `${selected[0].label} + ${selected.length - 1} more`;
  });

  readonly isMaxSelected = computed(() => {
    const max = this.maxSelected();

    return max !== undefined && this.value().length >= max;
  });

  isOptionDisabled(option: MultiSelectOption): boolean {
    return (
      option.disabled === true ||
      (this.isMaxSelected() && !this.value().includes(option.id))
    );
  }

  scrollActiveItemIntoView(): void {
    this.listbox()?.scrollActiveItemIntoView();
  }
}
