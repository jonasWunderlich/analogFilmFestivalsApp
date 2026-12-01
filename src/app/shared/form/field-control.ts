import { computed, Directive, input, output } from '@angular/core';
import { ValidationError } from '@angular/forms/signals';

let nextFieldId = 0;

/**
 * Shared state for all reusable form controls.
 *
 * Every input listed here is part of Angular's `FormUiControl` contract, so a
 * `[formField]` binding fills them in automatically (errors, disabled,
 * required, touched, ...). The control only has to render them and emit
 * `touch` when the user leaves the field.
 */
@Directive()
export abstract class FieldControl {
  /** Visible label. Also used as accessible name. */
  readonly label = input.required<string>();
  /** Optional help text, linked via `aria-describedby`. */
  readonly hint = input<string>();

  // Bound by [formField]
  readonly errors = input<readonly ValidationError.WithOptionalFieldTree[]>([]);
  readonly disabled = input(false);
  readonly readonly = input(false);
  readonly invalid = input(false);
  readonly touched = input(false);
  readonly required = input(false);
  readonly name = input('');

  readonly touch = output<void>();

  readonly id = `app-field-${nextFieldId++}`;
  readonly labelId = `${this.id}-label`;
  readonly hintId = `${this.id}-hint`;
  readonly errorId = `${this.id}-error`;

  /** Errors are shown once the user has interacted with the field (or the form was submitted). */
  readonly showErrors = computed(() => this.touched() && this.invalid());

  readonly describedBy = computed(() => {
    const ids = [];
    if (this.hint()) ids.push(this.hintId);
    if (this.showErrors()) ids.push(this.errorId);
    return ids.length ? ids.join(' ') : null;
  });

  markAsTouched(): void {
    this.touch.emit();
  }
}
