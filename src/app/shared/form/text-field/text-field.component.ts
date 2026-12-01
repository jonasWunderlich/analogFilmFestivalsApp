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
  templateUrl: './text-field.component.html',
  styleUrl: './text-field.component.scss',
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
