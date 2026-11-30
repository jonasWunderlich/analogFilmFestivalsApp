import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { PushPipe } from '@ngrx/component';
import { CinemaCreateComponent } from 'src/app/features/cinema/cinema-create/cinema-create.component';
import { CinemaEditComponent } from 'src/app/features/cinema/cinema-edit/cinema-edit.component';
import { CinemaFormComponent } from 'src/app/features/cinema/cinema-form/cinema-form.component';
import { CinemaService } from 'src/app/features/cinema/cinema.service';
import { AdminCinemaRoutingModule } from './admin-cinema-routing.module';

@NgModule({
  declarations: [CinemaCreateComponent, CinemaEditComponent],
  imports: [
    CommonModule,
    AdminCinemaRoutingModule,
    CinemaFormComponent,
    PushPipe,
  ],
  providers: [CinemaService],
})
export class AdminCinemaModule {}
