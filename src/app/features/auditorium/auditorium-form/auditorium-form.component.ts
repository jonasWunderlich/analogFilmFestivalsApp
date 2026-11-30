import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  form,
  FormField,
  FormRoot,
  min,
  required,
} from '@angular/forms/signals';
import {
  Auditorium,
  AUDITORIUM_ATTRIBUTES,
  AuditoriumCreate,
  PROJECTOR_35_DUAL,
  PROJECTOR_DCP,
  PROJECTORS_OPTIONS,
  SOUND_MONO,
  SOUND_OPTIONS,
  SOUND_STEREO,
} from 'src/app/core/_models/auditorium';
import { GenericContentFormComponent } from 'src/app/core/generics/generic-content-form.component';
import { FORM_CONTROLS } from 'src/app/shared/form';

@Component({
  selector: 'app-auditorium-form',
  templateUrl: './auditorium-form.component.html',
  styleUrls: ['./auditorium-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormField, FormRoot, ...FORM_CONTROLS],
})
export class AuditoriumFormComponent extends GenericContentFormComponent<
  Auditorium,
  AuditoriumCreate
> {
  readonly attributeOptions = AUDITORIUM_ATTRIBUTES;
  readonly projectorOptions = PROJECTORS_OPTIONS;
  readonly soundOptions = SOUND_OPTIONS;

  protected readonly model = this.createModel<AuditoriumCreate>({
    title: '',
    attributes: [],
    text: '',
    projectors: [PROJECTOR_35_DUAL.id, PROJECTOR_DCP.id],
    screen: '',
    seats: 100,
    sound: [SOUND_MONO.id, SOUND_STEREO.id],
  });

  protected readonly auditoriumForm = form(
    this.model,
    (path) => {
      required(path.title, { message: 'Title is required.' });
      min(path.seats, 0, {
        message: 'Die Anzahl der Sitze darf nicht negativ sein.',
      });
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
