import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';

import { PushPipe } from '@ngrx/component';
import { ProjectionDetailsComponent } from 'src/app/features/projection/projection-details/projection-details.component';
import { ProjectionOverviewComponent } from 'src/app/features/projection/projection-overview/projection-overview.component';
import { ProjectionService } from 'src/app/features/projection/projection.service';
import { OverviewListActionsComponent } from 'src/app/shared/view/overview-list-actions/overview-list-actions.component';
import { ProjectionRoutingModule } from './projection-routing.module';

@NgModule({
  declarations: [ProjectionOverviewComponent, ProjectionDetailsComponent],
  imports: [
    CommonModule,
    ProjectionRoutingModule,
    PushPipe,
    OverviewListActionsComponent,
  ],
  providers: [ProjectionService],
})
export class ProjectionModule {}
