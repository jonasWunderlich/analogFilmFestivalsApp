/** An entry of a select or multi-select. */
export interface FieldOption<T extends string = string> {
  id: T;
  label: string;
  disabled?: boolean;
}
