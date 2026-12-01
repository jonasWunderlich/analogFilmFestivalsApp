import { TestBed } from '@angular/core/testing';
import { getByLabel } from 'src/testing/form-test-helpers';
import { CheckboxFieldTestHostComponent } from './testing/checkbox-field-test-host.component';

describe('CheckboxFieldComponent', () => {
  it('should toggle the boolean model', () => {
    const fixture = TestBed.createComponent(CheckboxFieldTestHostComponent);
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
    const fixture = TestBed.createComponent(CheckboxFieldTestHostComponent);
    fixture.detectChanges();

    (fixture.nativeElement.querySelector('label') as HTMLLabelElement).click();
    fixture.detectChanges();
    expect(fixture.componentInstance.model().black).toBe(true);
  });
});
