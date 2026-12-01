import { CheckboxFieldComponent } from './checkbox-field/checkbox-field.component';
import { DateFieldComponent } from './date-field/date-field.component';
import { MultiSelectComponent } from './multi-select/multi-select.component';
import { NumberFieldComponent } from './number-field/number-field.component';
import { SelectFieldComponent } from './select-field/select-field.component';
import { TextFieldComponent } from './text-field/text-field.component';
import { TextareaFieldComponent } from './textarea-field/textarea-field.component';

export * from './checkbox-field/checkbox-field.component';
export * from './date-field/date-field.component';
export * from './field-control';
export * from './field-errors/field-errors.component';
export * from './field-option';
export * from './multi-select/multi-select.component';
export * from './number-field/number-field.component';
export * from './select-field/select-field.component';
export * from './text-field/text-field.component';
export * from './textarea-field/textarea-field.component';

/** All reusable form controls, for a component's `imports`. */
export const FORM_CONTROLS = [
  TextFieldComponent,
  TextareaFieldComponent,
  NumberFieldComponent,
  DateFieldComponent,
  CheckboxFieldComponent,
  SelectFieldComponent,
  MultiSelectComponent,
] as const;
