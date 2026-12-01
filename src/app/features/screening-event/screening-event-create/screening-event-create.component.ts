import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ScreeningEventCreate } from 'src/app/core/_models/screening-event';
import { ScreeningEventFormComponent } from '../screening-event-form/screening-event-form.component';
import { ScreeningEventCreateService } from './screening-event-create.service';

@Component({
  selector: 'app-screening-event-create',
  templateUrl: './screening-event-create.component.html',
  styleUrls: ['./screening-event-create.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [ScreeningEventCreateService],
  imports: [ScreeningEventFormComponent],
})
export class ScreeningEventCreateComponent {
  private readonly facade = inject(ScreeningEventCreateService);

  create(facade: ScreeningEventCreate) {
    this.facade.create(facade);
  }
}
