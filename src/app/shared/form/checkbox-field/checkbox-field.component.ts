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
  styleUrl: '../field.scss',
  styles: `
    .checkbox-field {
      display: flex;
      align-items: center;
      gap: 0.5em;
      margin-top: 1em;
    }
    .checkbox-field input {
      min-width: 0;
      margin: 0;
    }
    .checkbox-field label {
      margin: 0;
    }
  `,
  template: `
    <div class="checkbox-field">
      <input
        #input
        type="checkbox"
        [id]="id"
        [attr.name]="name() || null"
        [checked]="checked()"
        [disabled]="disabled() || readonly()"
        [required]="required()"
        [attr.aria-invalid]="showErrors()"
        [attr.aria-describedby]="describedBy()"
        (change)="checked.set(input.checked)"
        (blur)="markAsTouched()"
      />
      <label [id]="labelId" [for]="id">
        {{ label() }}
        @if (required()) {
          <span class="field__required" aria-hidden="true">*</span>
        }
      </label>
    </div>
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
