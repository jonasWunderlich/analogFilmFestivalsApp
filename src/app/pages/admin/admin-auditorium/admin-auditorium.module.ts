import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { PushPipe } from '@ngrx/component';
import { AuditoriumCreateComponent } from 'src/app/features/auditorium/auditorium-create/auditorium-create.component';
import { AuditoriumFormComponent } from 'src/app/features/auditorium/auditorium-form/auditorium-form.component';
import { AuditoriumService } from 'src/app/features/auditorium/auditorium.service';
import { AdminAuditoriumRoutingModule } from './admin-auditorium-routing.module';

@NgModule({
  imports: [
    CommonModule,
    AdminAuditoriumRoutingModule,
    AuditoriumFormComponent,
    PushPipe,
    AuditoriumCreateComponent,
  ],
  providers: [AuditoriumService],
})
export class AdminAuditoriumModule {}
