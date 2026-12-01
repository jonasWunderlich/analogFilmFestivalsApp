import { ComponentFixture } from '@angular/core/testing';

/**
 * Finds the form control that is labelled with `label`, the way a user (or a
 * screen reader) would: via `<label for>` or `aria-labelledby`.
 */
export function getByLabel<T extends HTMLElement = HTMLInputElement>(
  fixture: ComponentFixture<unknown>,
  label: string,
): T {
  const root = fixture.nativeElement as HTMLElement;
  const labels = Array.from(
    root.querySelectorAll<HTMLElement>('label, .field-label'),
  ).filter((el) => normalize(el.textContent) === label);
  if (labels.length !== 1) {
    throw new Error(`Expected one label "${label}", found ${labels.length}`);
  }
  const labelEl = labels[0];
  const control =
    labelEl instanceof HTMLLabelElement && labelEl.htmlFor
      ? root.querySelector<T>(`#${labelEl.htmlFor}`)
      : root.querySelector<T>(
          `[aria-labelledby~="${labelEl.id}"][role="combobox"]`,
        );
  if (!control) {
    throw new Error(`No control found for label "${label}"`);
  }
  return control;
}

/** Strips the required asterisk and whitespace from a label text. */
function normalize(text: string | null): string {
  return (text ?? '').replace(/\*/g, '').replace(/\s+/g, ' ').trim();
}

/** Types into an input/textarea like a user would. */
export function typeInto(
  element: HTMLInputElement | HTMLTextAreaElement,
  value: string,
): void {
  element.value = value;
  element.dispatchEvent(new Event('input'));
  element.dispatchEvent(new Event('blur'));
}

/** Submits a form element and waits for Angular to settle. */
export async function submit(
  fixture: ComponentFixture<unknown>,
): Promise<void> {
  const form = (fixture.nativeElement as HTMLElement).querySelector('form');
  form!.dispatchEvent(new Event('submit', { cancelable: true }));
  await fixture.whenStable();
  fixture.detectChanges();
}
