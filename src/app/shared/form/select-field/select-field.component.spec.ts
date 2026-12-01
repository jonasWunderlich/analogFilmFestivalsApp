import { ComponentFixture, TestBed } from '@angular/core/testing';
import { getByLabel } from 'src/testing/form-test-helpers';
import { SelectFieldTestHostComponent } from './testing/select-field-test-host.component';

describe('SelectFieldComponent', () => {
  let fixture: ComponentFixture<SelectFieldTestHostComponent>;
  let combobox: HTMLElement;

  async function settle() {
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
  }

  const options = () =>
    Array.from(document.querySelectorAll<HTMLElement>('[role="option"]'));

  beforeEach(async () => {
    fixture = TestBed.createComponent(SelectFieldTestHostComponent);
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
