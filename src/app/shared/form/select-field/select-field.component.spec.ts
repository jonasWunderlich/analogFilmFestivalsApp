import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { form, FormField, required } from '@angular/forms/signals';
import { getByLabel } from 'src/testing/form-test-helpers';
import { SelectFieldComponent } from './select-field.component';

@Component({
  imports: [FormField, SelectFieldComponent],
  template: `<app-select-field
    label="Format"
    [options]="options"
    [formField]="f.format"
  />`,
})
class HostComponent {
  readonly options = [
    { id: '35mm', label: '35 mm' },
    { id: '16mm', label: '16 mm' },
    { id: 'dcp', label: 'DCP', disabled: true },
  ];
  readonly model = signal({ format: '35mm' });
  readonly f = form(this.model, (p) =>
    required(p.format, { message: 'Format fehlt' }),
  );
}

describe('SelectFieldComponent', () => {
  let fixture: ComponentFixture<HostComponent>;
  let combobox: HTMLElement;

  async function settle() {
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
  }

  const options = () =>
    Array.from(document.querySelectorAll<HTMLElement>('[role="option"]'));

  beforeEach(async () => {
    fixture = TestBed.createComponent(HostComponent);
    await settle();
    combobox = getByLabel<HTMLElement>(fixture, 'Format');
  });

  it('should render an accessible combobox with the selected label', () => {
    expect(combobox.getAttribute('role')).toBe('combobox');
    expect(combobox.getAttribute('aria-expanded')).toBe('false');
    expect(combobox.getAttribute('aria-required')).toBe('true');
    expect(combobox.textContent).toContain('35 mm');
  });

  it('should open a listbox and select an option by click', async () => {
    combobox.click();
    await settle();

    expect(combobox.getAttribute('aria-expanded')).toBe('true');
    expect(document.querySelector('[role="listbox"]')).toBeTruthy();
    expect(options()[0].getAttribute('aria-selected')).toBe('true');
    expect(options()[2].getAttribute('aria-disabled')).toBe('true');

    options()[1].click();
    await settle();

    expect(fixture.componentInstance.model().format).toBe('16mm');
    expect(combobox.textContent).toContain('16 mm');
    expect(combobox.getAttribute('aria-expanded')).toBe('false');
  });

  it('should be operable with the keyboard', async () => {
    combobox.click();
    await settle();

    combobox.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown' }));
    await settle();
    combobox.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    await settle();

    expect(fixture.componentInstance.model().format).toBe('16mm');
  });

  it('should show the placeholder and a required error after blur', async () => {
    fixture.componentInstance.model.set({ format: '' });
    await settle();
    expect(combobox.textContent).toContain('Bitte wählen');

    combobox.dispatchEvent(new FocusEvent('focusout', { bubbles: true }));
    await settle();

    expect(combobox.getAttribute('aria-invalid')).toBe('true');
    expect(fixture.nativeElement.textContent).toContain('Format fehlt');
  });
});
