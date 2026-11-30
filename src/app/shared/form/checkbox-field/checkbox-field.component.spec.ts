import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { form, FormField } from '@angular/forms/signals';
import { getByLabel } from 'src/testing/form-test-helpers';
import { CheckboxFieldComponent } from './checkbox-field.component';

@Component({
  imports: [FormField, CheckboxFieldComponent],
  template: `<app-checkbox-field label="Schwärzen" [formField]="f.black" />`,
})
class HostComponent {
  readonly model = signal({ black: false });
  readonly f = form(this.model);
}

describe('CheckboxFieldComponent', () => {
  it('should toggle the boolean model', () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();

    const checkbox = getByLabel(fixture, 'Schwärzen');
    expect(checkbox.type).toBe('checkbox');
    expect(checkbox.checked).toBe(false);

    checkbox.click();
    fixture.detectChanges();
    expect(fixture.componentInstance.model().black).toBe(true);

    fixture.componentInstance.model.set({ black: false });
    fixture.detectChanges();
    expect(checkbox.checked).toBe(false);
  });

  it('should be toggled by clicking its label', () => {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();

    (fixture.nativeElement.querySelector('label') as HTMLLabelElement).click();
    fixture.detectChanges();
    expect(fixture.componentInstance.model().black).toBe(true);
  });
});
