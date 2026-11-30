import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  inject,
} from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PushPipe } from '@ngrx/component';
import { OverviewListActionsComponent } from '../../../shared/view/overview-list-actions/overview-list-actions.component';
import { ProjectionDetailsService } from './projection-details.service';

@Component({
  selector: 'app-projection',
  templateUrl: './projection-details.component.html',
  styleUrls: ['./projection-details.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [ProjectionDetailsService],
  imports: [OverviewListActionsComponent, PushPipe],
})
export class ProjectionDetailsComponent implements OnInit {
  private readonly facade = inject(ProjectionDetailsService);
  private readonly route = inject(ActivatedRoute);

  activeProjection$ = this.facade.activeProjection$;

  ngOnInit(): void {
    this.facade.dispatch();
    this.route.params.subscribe((params) => {
      this.facade.setActiveId(params['id']);
    });
  }

  delete(id: string): void {
    this.facade.delete(id);
  }
}
