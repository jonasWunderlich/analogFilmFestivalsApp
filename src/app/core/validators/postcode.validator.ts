import { SchemaPath, validate } from '@angular/forms/signals';

const POSTCODE_PATTERN = /(^\d{4}$)|(^\d{5}$)/;

/** German/Austrian/Swiss postcodes: 4 or 5 digits (dashes are ignored). Empty is valid. */
export function isValidPostcode(value: string | null | undefined): boolean {
  if (!value) {
    return true;
  }
  return POSTCODE_PATTERN.test(value.replace(/-/g, ''));
}

/** Signal Forms rule: validates a postcode field. */
export function postcode(
  path: SchemaPath<string>,
  options: { message?: string } = {},
): void {
  validate(path, ({ value }) =>
    isValidPostcode(value())
      ? null
      : {
          kind: 'postcode',
          message:
            options.message ?? 'Bitte eine gültige Postleitzahl eingeben.',
        },
  );
}
