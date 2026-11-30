import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ValidationError } from '@angular/forms/signals';

type AnyError = ValidationError.WithOptionalFieldTree & Record<string, unknown>;

/** German fallback texts for Angular's built-in validators. */
export function errorMessage(
  error: ValidationError.WithOptionalFieldTree,
): string {
  if (error.message) {
    return error.message;
  }
  const e = error as AnyError;
  switch (e.kind) {
    case 'required':
      return 'Dieses Feld ist erforderlich.';
    case 'minLength':
      return `Bitte mindestens ${e['minLength']} Zeichen eingeben.`;
    case 'maxLength':
      return `Bitte höchstens ${e['maxLength']} Zeichen eingeben.`;
    case 'min':
      return `Der Wert muss mindestens ${e['min']} sein.`;
    case 'max':
      return `Der Wert darf höchstens ${e['max']} sein.`;
    case 'email':
      return 'Bitte eine gültige E-Mail-Adresse eingeben.';
    case 'pattern':
      return 'Das Format ist ungültig.';
    default:
      return 'Ungültige Eingabe.';
  }
}

/**
 * Renders the validation messages of a field.
 *
 * The container is always in the DOM and is a polite live region, so screen
 * readers announce new errors without moving focus.
 */
@Component({
  selector: 'app-field-errors',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'aria-live': 'polite',
    '[attr.id]': 'errorId()',
    class: 'field-errors',
  },
  template: `
    @if (show()) {
      @for (error of errors(); track $index) {
        <span class="field-errors__message">{{ message(error) }}</span>
      }
    }
  `,
  styles: `
    :host {
      display: block;
      color: var(--color-error, #b00020);
      font-size: 0.875em;
    }
    .field-errors__message {
      display: block;
    }
  `,
})
export class FieldErrorsComponent {
  readonly errorId = input.required<string>();
  readonly errors = input<readonly ValidationError.WithOptionalFieldTree[]>([]);
  readonly show = input(false);

  protected readonly message = errorMessage;
}
