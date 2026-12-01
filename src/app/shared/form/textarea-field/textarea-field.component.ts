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
  templateUrl: './textarea-field.component.html',
  styleUrl: './textarea-field.component.scss',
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
