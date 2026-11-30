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

/** Multi line text input with label, hint and accessible error output. */
@Component({
  selector: 'app-textarea-field',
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
    <textarea
      #textarea
      [id]="id"
      [rows]="rows()"
      [attr.name]="name() || null"
      [value]="value()"
      [disabled]="disabled()"
      [readOnly]="readonly()"
      [required]="required()"
      [attr.aria-invalid]="showErrors()"
      [attr.aria-describedby]="describedBy()"
      (input)="value.set(textarea.value)"
      (blur)="markAsTouched()"
    ></textarea>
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
export class TextareaFieldComponent
  extends FieldControl
  implements FormValueControl<string>
{
  readonly value = model('');
  readonly rows = input(5);

  private readonly textareaEl =
    viewChild.required<ElementRef<HTMLTextAreaElement>>('textarea');

  focus(options?: FocusOptions): void {
    this.textareaEl().nativeElement.focus(options);
  }
}
