import {
  ChangeDetectionStrategy,
  Component,
  output,
  signal,
} from '@angular/core';
import {
  FieldTree,
  form,
  FormField,
  FormRoot,
  required,
} from '@angular/forms/signals';
import {
  AuditoriumCreate,
  AUDITORIUM_ATTRIBUTES,
  PROJECTORS_OPTIONS,
  PROJECTOR_35_DUAL,
  PROJECTOR_DCP,
  SOUND_MONO,
  SOUND_OPTIONS,
  SOUND_STEREO,
} from 'src/app/core/_models/auditorium';
import { MultiSelectComponent } from 'src/app/multi-select/multi-select.component';

@Component({
  selector: 'app-auditorium-form',
  templateUrl: './auditorium-form.component.html',
  styleUrls: ['./auditorium-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormField, FormRoot, MultiSelectComponent],
})
export class AuditoriumFormComponent {
  readonly submitEvent = output<AuditoriumCreate>();

  attributeOptions = AUDITORIUM_ATTRIBUTES;
  projectorOptions = PROJECTORS_OPTIONS;
  soundOptions = SOUND_OPTIONS;

  readonly #auditoriumForm = signal({
    title: '',
    attributes: [],
    text: '',
    projectors: [PROJECTOR_35_DUAL.id, PROJECTOR_DCP.id],
    screen: '',
    seats: 100,
    sound: [SOUND_MONO.id, SOUND_STEREO.id],
  });

  protected readonly auditoriumForm = form(
    this.#auditoriumForm,
    (path) => {
      required(path.title, { message: 'Title is required.' });
    },
    {
      submission: {
        action: async (auditoriumForm) => {
          this.submitEvent.emit(auditoriumForm().value());
        },
      },
    }
  );

  isInvalid(field: FieldTree<unknown>): boolean | null {
    if (!field().touched()) {
      return null;
    }
    return field().invalid();
  }
}
