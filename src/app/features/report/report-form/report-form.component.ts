import { ChangeDetectionStrategy, Component } from '@angular/core';
import { form, FormField, FormRoot, required } from '@angular/forms/signals';
import { RouterLink } from '@angular/router';
import { Report, ReportCreate } from 'src/app/core/_models/report';
import { GenericContentFormComponent } from 'src/app/core/generics/generic-content-form.component';
import { FORM_CONTROLS } from 'src/app/shared/form';

interface ReportFormModel {
  title: string;
  text: string;
  date: string;
  /** Image references, one per line. */
  images: string;
}

@Component({
  selector: 'app-report-form',
  templateUrl: './report-form.component.html',
  styleUrls: ['./report-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormField, FormRoot, RouterLink, ...FORM_CONTROLS],
})
export class ReportFormComponent extends GenericContentFormComponent<
  Report,
  ReportCreate
> {
  protected readonly model = this.createModel<ReportFormModel>(
    { title: '', text: '', date: new Date().toJSON(), images: '' },
    (report) => ({ ...report, images: (report.images ?? []).join('\n') }),
  );

  protected readonly reportForm = form(
    this.model,
    (path) => {
      required(path.title, { message: 'Bitte einen Titel eingeben.' });
      required(path.text, { message: 'Bitte eine Beschreibung eingeben.' });
    },
    {
      submission: {
        action: async (field) => {
          const { images, ...rest } = field().value();
          this.submitEvent.emit({
            ...rest,
            images: images
              .split('\n')
              .map((image) => image.trim())
              .filter(Boolean),
          });
        },
      },
    },
  );
}
