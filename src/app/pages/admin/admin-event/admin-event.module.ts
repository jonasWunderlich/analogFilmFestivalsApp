import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { PushPipe } from '@ngrx/component';
import { ScreeningEventCreateComponent } from 'src/app/features/screening-event/screening-event-create/screening-event-create.component';
import { ScreeningEventEditComponent } from 'src/app/features/screening-event/screening-event-edit/screening-event-edit.component';
import { ScreeningEventFormComponent } from 'src/app/features/screening-event/screening-event-form/screening-event-form.component';
import { ScreeningEventService } from 'src/app/features/screening-event/screening-event.service';
import { AdminScreeningEventRoutingModule } from './admin-event-routing.module';

@NgModule({
  declarations: [ScreeningEventCreateComponent, ScreeningEventEditComponent],
  imports: [
    CommonModule,
    AdminScreeningEventRoutingModule,
    ScreeningEventFormComponent,
    PushPipe,
  ],
  providers: [ScreeningEventService],
})
export class AdminEventModule {}
