import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ProjectionCreate } from 'src/app/core/_models/projection';
import { ProjectionFormComponent } from '../projection-form/projection-form.component';
import { ProjectionCreateFacadeService } from './projection-create.service';

@Component({
  selector: 'app-projection-create',
  templateUrl: './projection-create.component.html',
  styleUrls: ['./projection-create.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [ProjectionCreateFacadeService],
  imports: [ProjectionFormComponent],
})
export class ProjectionCreateComponent {
  private readonly service = inject(ProjectionCreateFacadeService);

  create(projection: ProjectionCreate) {
    this.service.create(projection);
  }
}
