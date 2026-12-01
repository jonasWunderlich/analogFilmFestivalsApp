import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import {
  form,
  FormField,
  FormRoot,
  minLength,
  pattern,
  required,
} from '@angular/forms/signals';
import { TextFieldComponent } from 'src/app/shared/form';

const EMPTY_LOGIN = { username: '', password: '' };

@Component({
  selector: 'app-login-form',
  templateUrl: './login-form.component.html',
  styleUrls: ['./login-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormField, FormRoot, TextFieldComponent],
})
export class LoginFormComponent {
  protected readonly model = signal({ ...EMPTY_LOGIN });

  protected readonly loginForm = form(
    this.model,
    (path) => {
      required(path.username, {
        message: 'Bitte einen Benutzernamen eingeben.',
      });
      required(path.password, { message: 'Bitte ein Passwort eingeben.' });
      minLength(path.password, 8, {
        message: 'Das Passwort muss mindestens 8 Zeichen haben.',
      });
      pattern(path.password, /\d/, {
        message: 'Das Passwort muss mindestens eine Ziffer enthalten.',
      });
    },
    {
      submission: {
        action: async (field) => {
          // There is no login backend yet; just clear the form.
          this.model.set({ ...EMPTY_LOGIN });
          field().reset();
        },
      },
    },
  );
}
