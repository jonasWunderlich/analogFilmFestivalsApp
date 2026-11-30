import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { PushPipe } from '@ngrx/component';
import { ProjectionCreateComponent } from 'src/app/features/projection/projection-create/projection-create.component';
import { ProjectionEditComponent } from 'src/app/features/projection/projection-edit/projection-edit.component';
import { ProjectionFormComponent } from 'src/app/features/projection/projection-form/projection-form.component';
import { ProjectionService } from 'src/app/features/projection/projection.service';
import { AdminProjectionRoutingModule } from './admin-projection-routing.module';

@NgModule({
  declarations: [ProjectionCreateComponent, ProjectionEditComponent],
  imports: [
    CommonModule,
    AdminProjectionRoutingModule,
    ProjectionFormComponent,
    PushPipe,
  ],
  providers: [ProjectionService],
})
export class AdminProjectionModule {}
