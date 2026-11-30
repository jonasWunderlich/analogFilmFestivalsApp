import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { form, FormField, min } from '@angular/forms/signals';
import { getByLabel, typeInto } from 'src/testing/form-test-helpers';
import { NumberFieldComponent } from './number-field.component';

@Component({
  imports: [FormField, NumberFieldComponent],
  template: `<app-number-field label="Sitze" [formField]="f.seats" />`,
})
class HostComponent {
  readonly model = signal({ seats: 100 });
  readonly f = form(this.model, (p) => min(p.seats, 1));
}

describe('NumberFieldComponent', () => {
  it('should bind a number and its min constraint', () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();

    const input = getByLabel(fixture, 'Sitze');
    expect(input.type).toBe('number');
    expect(input.value).toBe('100');
    expect(input.min).toBe('1');

    typeInto(input, '42');
    expect(fixture.componentInstance.model().seats).toBe(42);
  });

  it('should show an error below min', () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();

    typeInto(getByLabel(fixture, 'Sitze'), '0');
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain(
      'Der Wert muss mindestens 1 sein.',
    );
  });

  it('should render NaN as an empty field', () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.componentInstance.model.set({ seats: Number.NaN });
    fixture.detectChanges();
    expect(getByLabel(fixture, 'Sitze').value).toBe('');
  });
});
