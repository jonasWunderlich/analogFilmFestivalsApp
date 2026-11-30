import { Directive, inject, input, OnChanges, output } from '@angular/core';
import { NonNullableFormBuilder } from '@angular/forms';

@Directive()
export abstract class GenericContentFormComponent<
  T extends { id: string },
  TC,
> implements OnChanges {
  editMode = false;
  fb = inject(NonNullableFormBuilder);
  form?: any;
  formOptionsObject?: object;
  hasUnsavedChanges = false;

  readonly inputValue = input<T>();
  readonly submitEvent = output<TC>();
  readonly deleteEvent = output<T>();

  delete() {
    const inputValue = this.inputValue();
    if (this.editMode && inputValue) {
      this.deleteEvent.emit(inputValue);
    }
  }

  ngOnChanges(): void {
    if (this.form) {
      const inputValue = this.inputValue();
      if (inputValue?.id) {
        this.setFormValues(inputValue);
        this.editMode = true;
      }
    }
  }

  setFormValues(inputValue: T) {
    if (this.form) {
      this.form.patchValue(inputValue);
    }
  }

  submitForm() {
    if (this.form?.valid) {
      this.submitEvent.emit(this.form.getRawValue());
    }
  }
}
