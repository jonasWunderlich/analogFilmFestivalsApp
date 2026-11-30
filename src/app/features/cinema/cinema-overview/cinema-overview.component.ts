import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PushPipe } from '@ngrx/component';
import { Cinema } from 'src/app/core/_models/cinema';
import { LoadingComponent } from '../../../shared/ui/loading/loading.component';
import { OverviewListActionsComponent } from '../../../shared/view/overview-list-actions/overview-list-actions.component';
import { CinemaOverviewService } from './cinema-overview.service';

@Component({
  selector: 'app-cinema-overview',
  templateUrl: './cinema-overview.component.html',
  styleUrls: ['./cinema-overview.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [CinemaOverviewService],
  imports: [
    LoadingComponent,
    RouterLink,
    OverviewListActionsComponent,
    PushPipe,
  ],
})
export class CinemaOverviewComponent {
  private readonly facade = inject(CinemaOverviewService);

  cinemas$ = this.facade.cinemas$;
  loading$ = this.facade.loading$;

  constructor() {
    this.facade.dispatchEnter();
  }

  delete(id: string) {
    this.facade.delete(id);
  }

  trackByCinemaId(index: number, item: Cinema): string {
    return item.id;
  }
}
