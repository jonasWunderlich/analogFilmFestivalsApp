import { TestBed } from '@angular/core/testing';
import { getByLabel, typeInto } from 'src/testing/form-test-helpers';
import { dateInputToIso, isoToDateInput } from './date-field.component';
import { DateFieldTestHostComponent } from './testing/date-field-test-host.component';

describe('DateFieldComponent', () => {
  it('should convert between ISO strings and date input values', () => {
    expect(isoToDateInput(new Date(2026, 0, 2).toISOString())).toBe(
      '2026-01-02',
    );
    expect(isoToDateInput('')).toBe('');
    expect(isoToDateInput('kein Datum')).toBe('');
    expect(dateInputToIso('2026-01-02')).toBe(
      new Date(2026, 0, 2).toISOString(),
    );
    expect(dateInputToIso('')).toBe('');
  });

  it('should show and write the local date', () => {
    const fixture = TestBed.createComponent(DateFieldTestHostComponent);
    fixture.detectChanges();

    const input = getByLabel(fixture, 'Datum');
    expect(input.type).toBe('date');
    expect(input.value).toBe('2026-05-17');

    typeInto(input, '2026-12-31');
    expect(fixture.componentInstance.model().date).toBe(
      new Date(2026, 11, 31).toISOString(),
    );
  });
});
