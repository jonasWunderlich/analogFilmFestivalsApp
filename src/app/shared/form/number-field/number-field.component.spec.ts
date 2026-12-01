import { TestBed } from '@angular/core/testing';
import { getByLabel, typeInto } from 'src/testing/form-test-helpers';
import { NumberFieldTestHostComponent } from './testing/number-field-test-host.component';

describe('NumberFieldComponent', () => {
  it('should bind a number and its min constraint', () => {
    const fixture = TestBed.createComponent(NumberFieldTestHostComponent);
    fixture.detectChanges();

    const input = getByLabel(fixture, 'Sitze');
    expect(input.type).toBe('number');
    expect(input.value).toBe('100');
    expect(input.min).toBe('1');

    typeInto(input, '42');
    expect(fixture.componentInstance.model().seats).toBe(42);
  });

  it('should show an error below min', () => {
    const fixture = TestBed.createComponent(NumberFieldTestHostComponent);
    fixture.detectChanges();

    typeInto(getByLabel(fixture, 'Sitze'), '0');
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain(
      'Der Wert muss mindestens 1 sein.',
    );
  });

  it('should render NaN as an empty field', () => {
    const fixture = TestBed.createComponent(NumberFieldTestHostComponent);
    fixture.componentInstance.model.set({ seats: Number.NaN });
    fixture.detectChanges();
    expect(getByLabel(fixture, 'Sitze').value).toBe('');
  });
});
