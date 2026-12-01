import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  disabled,
  form,
  FormField,
  FormRoot,
  required,
} from '@angular/forms/signals';
import { RouterLink } from '@angular/router';
import { ScreeningEventType } from 'src/app/core/_models/sceening-event-type';
import {
  ScreeningEvent,
  ScreeningEventCreate,
} from 'src/app/core/_models/screening-event';
import { GenericContentFormComponent } from 'src/app/core/generics/generic-content-form.component';
import { postcode } from 'src/app/core/validators/postcode.validator';
import { FieldOption, FORM_CONTROLS } from 'src/app/shared/form';

const SCREENING_EVENT_DEFAULTS: Required<ScreeningEventCreate> = {
  title: '',
  text: '',
  start: new Date().toJSON(),
  end: new Date().toJSON(),
  type: ScreeningEventType.FESTIVAL,
  street: '',
  postcode: '',
  city: '',
  mail: '',
  phone: '',
  linkHomepage: '',
  linkProgram: '',
};

@Component({
  selector: 'app-screening-event-form',
  templateUrl: './screening-event-form.component.html',
  styleUrls: ['./screening-event-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormField, FormRoot, RouterLink, ...FORM_CONTROLS],
})
export class ScreeningEventFormComponent extends GenericContentFormComponent<
  ScreeningEvent,
  ScreeningEventCreate
> {
  readonly typeOptions: FieldOption<ScreeningEventType>[] = Object.values(
    ScreeningEventType,
  ).map((type) => ({ id: type, label: type }));

  protected readonly model = this.createModel({
    ...SCREENING_EVENT_DEFAULTS,
    start: new Date().toJSON(),
    end: new Date().toJSON(),
  });

  protected readonly eventForm = form(
    this.model,
    (path) => {
      required(path.title, { message: 'Bitte einen Titel eingeben.' });
      required(path.start, { message: 'Bitte ein Startdatum wählen.' });
      required(path.type);
      // A single screening has no end date.
      disabled(
        path.end,
        ({ valueOf }) =>
          valueOf(path.type) === ScreeningEventType.SINGLE &&
          'Ein Special hat kein Enddatum.',
      );
      postcode(path.postcode);
    },
    {
      submission: {
        action: async (field) => {
          this.submitEvent.emit(field().value());
        },
      },
    },
  );
}
