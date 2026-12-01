import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { form } from '@angular/forms/signals';
import { isValidPostcode, postcode } from './postcode.validator';

describe('postcode validator', () => {
  it('should accept empty, 4 and 5 digit postcodes', () => {
    expect(isValidPostcode('')).toBe(true);
    expect(isValidPostcode('1010')).toBe(true);
    expect(isValidPostcode('04109')).toBe(true);
    expect(isValidPostcode('04-109')).toBe(true);
    expect(isValidPostcode('123')).toBe(false);
    expect(isValidPostcode('ABCDE')).toBe(false);
  });

  it('should add a postcode error to a signal form field', () => {
    TestBed.runInInjectionContext(() => {
      const model = signal({ plz: '12' });
      const f = form(model, (p) => postcode(p.plz));
      expect(f.plz().errors()).toEqual([
        expect.objectContaining({ kind: 'postcode' }),
      ]);
      model.set({ plz: '12345' });
      expect(f.plz().valid()).toBe(true);
    });
  });
});
