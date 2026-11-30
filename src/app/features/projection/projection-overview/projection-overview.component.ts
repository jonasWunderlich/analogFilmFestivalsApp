import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Projection } from 'src/app/core/_models/projection';
import { ProjectionOverviewService } from './projection-overview.service';

@Component({
  selector: 'app-projection-overview',
  templateUrl: './projection-overview.component.html',
  styleUrls: ['./projection-overview.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [ProjectionOverviewService],
  standalone: false,
})
export class ProjectionOverviewComponent {
  private readonly facade = inject(ProjectionOverviewService);

  projections$ = this.facade.projections$;

  constructor() {
    this.facade.dispatchEnter();
  }

  public delete(id: string) {
    this.facade.delete(id);
  }

  public trackByProjectionId(index: number, item: Projection): string {
    return item.id;
  }
}
