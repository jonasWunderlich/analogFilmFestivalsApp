import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  disabled,
  form,
  FormField,
  readonly,
  required,
} from '@angular/forms/signals';
import { getByLabel, typeInto } from 'src/testing/form-test-helpers';
import { TextFieldComponent } from './text-field.component';

@Component({
  imports: [FormField, TextFieldComponent],
  template: `
    <app-text-field
      label="Name"
      hint="Vor- und Nachname"
      [formField]="f.name"
    />
    <app-text-field label="Mail" type="email" [formField]="f.mail" />
    <app-text-field label="Code" [formField]="f.code" />
  `,
})
class HostComponent {
  readonly model = signal({ name: '', mail: 'a@b.de', code: 'X' });
  readonly locked = signal(false);
  readonly f = form(this.model, (p) => {
    required(p.name, { message: 'Name fehlt' });
    disabled(p.mail, () => this.locked());
    readonly(p.code);
  });
}

describe('TextFieldComponent', () => {
  function setup() {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    return fixture;
  }

  it('should connect label and input', () => {
    const fixture = setup();
    const input = getByLabel(fixture, 'Name');
    expect(input.tagName).toBe('INPUT');
    expect(input.type).toBe('text');
    expect(getByLabel(fixture, 'Mail').type).toBe('email');
  });

  it('should write typed text into the form model', () => {
    const fixture = setup();
    typeInto(getByLabel(fixture, 'Name'), 'Agnès Varda');
    expect(fixture.componentInstance.model().name).toBe('Agnès Varda');
  });

  it('should render model changes', () => {
    const fixture = setup();
    fixture.componentInstance.model.update((m) => ({ ...m, name: 'Chantal' }));
    fixture.detectChanges();
    expect(getByLabel(fixture, 'Name').value).toBe('Chantal');
  });

  it('should mark required fields', () => {
    const fixture = setup();
    const input = getByLabel(fixture, 'Name');
    expect(input.required).toBe(true);
    expect(fixture.nativeElement.querySelector('label').textContent).toContain(
      '*',
    );
  });

  it('should show errors only after the field was touched', () => {
    const fixture = setup();
    const input = getByLabel(fixture, 'Name');
    expect(input.getAttribute('aria-invalid')).toBe('false');
    expect(fixture.nativeElement.textContent).not.toContain('Name fehlt');

    input.dispatchEvent(new Event('blur'));
    fixture.detectChanges();

    expect(input.getAttribute('aria-invalid')).toBe('true');
    const describedBy = input.getAttribute('aria-describedby')!.split(' ');
    const error = fixture.nativeElement.querySelector(`#${describedBy[1]}`);
    expect(error.getAttribute('aria-live')).toBe('polite');
    expect(error.textContent).toContain('Name fehlt');
  });

  it('should link the hint via aria-describedby', () => {
    const fixture = setup();
    const input = getByLabel(fixture, 'Name');
    const hint = fixture.nativeElement.querySelector(
      `#${input.getAttribute('aria-describedby')}`,
    );
    expect(hint.textContent).toContain('Vor- und Nachname');
  });

  it('should reflect disabled and readonly state', () => {
    const fixture = setup();
    expect(getByLabel(fixture, 'Code').readOnly).toBe(true);
    expect(getByLabel(fixture, 'Mail').disabled).toBe(false);

    fixture.componentInstance.locked.set(true);
    fixture.detectChanges();
    expect(getByLabel(fixture, 'Mail').disabled).toBe(true);
  });
});
