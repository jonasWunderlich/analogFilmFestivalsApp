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

export type TextFieldType =
  'text' | 'email' | 'url' | 'tel' | 'password' | 'search';

/** Single line text input with label, hint and accessible error output. */
@Component({
  selector: 'app-text-field',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FieldErrorsComponent],
  styleUrl: '../field.scss',
  template: `
    <label [id]="labelId" [for]="id">
      {{ label() }}
      @if (required()) {
        <span class="field__required" aria-hidden="true">*</span>
      }
    </label>
    <input
      #input
      [id]="id"
      [type]="type()"
      [attr.name]="name() || null"
      [attr.autocomplete]="autocomplete() ?? null"
      [attr.placeholder]="placeholder() ?? null"
      [value]="value()"
      [disabled]="disabled()"
      [readOnly]="readonly()"
      [required]="required()"
      [attr.aria-invalid]="showErrors()"
      [attr.aria-describedby]="describedBy()"
      (input)="value.set(input.value)"
      (blur)="markAsTouched()"
    />
    @if (hint()) {
      <small class="field__hint" [id]="hintId">{{ hint() }}</small>
    }
    <app-field-errors
      [errorId]="errorId"
      [errors]="errors()"
      [show]="showErrors()"
    />
  `,
})
export class TextFieldComponent
  extends FieldControl
  implements FormValueControl<string>
{
  readonly value = model('');
  readonly type = input<TextFieldType>('text');
  readonly autocomplete = input<string>();
  readonly placeholder = input<string>();

  private readonly inputEl =
    viewChild.required<ElementRef<HTMLInputElement>>('input');

  focus(options?: FocusOptions): void {
    this.inputEl().nativeElement.focus(options);
  }
}
