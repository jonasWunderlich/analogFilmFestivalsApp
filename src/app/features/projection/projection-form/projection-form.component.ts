import { ChangeDetectionStrategy, Component } from '@angular/core';
import { form, FormField, FormRoot, required } from '@angular/forms/signals';
import { RouterLink } from '@angular/router';
import { Projection, ProjectionCreate } from 'src/app/core/_models/projection';
import { GenericContentFormComponent } from 'src/app/core/generics/generic-content-form.component';
import { FORM_CONTROLS } from 'src/app/shared/form';

interface ProjectionFormModel {
  title: string;
  date: string;
  tmdb: string;
  black: boolean;
  agent: string;
  text: string;
}

@Component({
  selector: 'app-projection-form',
  templateUrl: './projection-form.component.html',
  styleUrls: ['./projection-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormField, FormRoot, RouterLink, ...FORM_CONTROLS],
})
export class ProjectionFormComponent extends GenericContentFormComponent<
  Projection,
  ProjectionCreate
> {
  protected readonly model = this.createModel<ProjectionFormModel>({
    title: '',
    date: new Date().toJSON(),
    tmdb: '',
    black: false,
    agent: '',
    text: '',
  });

  protected readonly projectionForm = form(
    this.model,
    (path) => {
      required(path.title, { message: 'Bitte einen Filmtitel eingeben.' });
      required(path.date, { message: 'Bitte ein Datum wählen.' });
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
