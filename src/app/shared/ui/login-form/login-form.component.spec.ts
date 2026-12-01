import { ComponentFixture, TestBed } from '@angular/core/testing';
import { getByLabel, submit, typeInto } from 'src/testing/form-test-helpers';
import { LoginFormComponent } from './login-form.component';

describe('LoginFormComponent', () => {
  let component: LoginFormComponent;
  let fixture: ComponentFixture<LoginFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoginFormComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(LoginFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should use a password input', () => {
    expect(getByLabel(fixture, 'Passwort').type).toBe('password');
  });

  it('should validate the password', async () => {
    typeInto(getByLabel(fixture, 'Username'), 'jonas');
    typeInto(getByLabel(fixture, 'Passwort'), 'kurz');
    fixture.detectChanges();
    await fixture.whenStable();

    const text = fixture.nativeElement.textContent;
    expect(text).toContain('Das Passwort muss mindestens 8 Zeichen haben.');
    expect(text).toContain(
      'Das Passwort muss mindestens eine Ziffer enthalten.',
    );
  });

  it('should clear the form after a valid submit', async () => {
    typeInto(getByLabel(fixture, 'Username'), 'jonas');
    typeInto(getByLabel(fixture, 'Passwort'), 'geheim123');
    fixture.detectChanges();
    await submit(fixture);

    expect(getByLabel(fixture, 'Username').value).toBe('');
    expect(getByLabel(fixture, 'Passwort').value).toBe('');
    expect(getByLabel(fixture, 'Passwort').getAttribute('aria-invalid')).toBe(
      'false',
    );
  });
});
