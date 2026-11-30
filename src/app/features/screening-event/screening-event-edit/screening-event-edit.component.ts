import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  inject,
} from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PushPipe } from '@ngrx/component';
import {
  ScreeningEvent,
  ScreeningEventCreate,
} from 'src/app/core/_models/screening-event';
import { ScreeningEventFormComponent } from '../screening-event-form/screening-event-form.component';
import { ScreeningEventEditService } from './screening-event-edit.service';

@Component({
  selector: 'app-screening-event-edit',
  templateUrl: './screening-event-edit.component.html',
  styleUrls: ['./screening-event-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [ScreeningEventEditService],
  imports: [ScreeningEventFormComponent, PushPipe],
})
export class ScreeningEventEditComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly facade = inject(ScreeningEventEditService);

  screeningEvent$ = this.facade.event$;

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      this.facade.setActiveId(params['id']);
    });
  }

  update(item: ScreeningEventCreate) {
    this.facade.update(item);
  }

  delete(screeningEvent: ScreeningEvent) {
    this.facade.delete(screeningEvent.id);
  }
}
