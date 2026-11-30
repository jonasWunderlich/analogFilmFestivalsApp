import { TestBed } from '@angular/core/testing';
import { FieldErrorsComponent, errorMessage } from './field-errors.component';

describe('FieldErrorsComponent', () => {
  it('should prefer the validator message and fall back to German defaults', () => {
    expect(errorMessage({ kind: 'required', message: 'Eigene' })).toBe(
      'Eigene',
    );
    expect(errorMessage({ kind: 'required' })).toBe(
      'Dieses Feld ist erforderlich.',
    );
    expect(errorMessage({ kind: 'minLength', minLength: 3 } as never)).toBe(
      'Bitte mindestens 3 Zeichen eingeben.',
    );
    expect(errorMessage({ kind: 'custom' })).toBe('Ungültige Eingabe.');
  });

  it('should render errors only when shown, inside a live region', () => {
    const fixture = TestBed.createComponent(FieldErrorsComponent);
    fixture.componentRef.setInput('errorId', 'x-error');
    fixture.componentRef.setInput('errors', [{ kind: 'required' }]);
    fixture.detectChanges();

    const host: HTMLElement = fixture.nativeElement;
    expect(host.id).toBe('x-error');
    expect(host.getAttribute('aria-live')).toBe('polite');
    expect(host.textContent?.trim()).toBe('');

    fixture.componentRef.setInput('show', true);
    fixture.detectChanges();
    expect(host.textContent).toContain('Dieses Feld ist erforderlich.');
  });
});
