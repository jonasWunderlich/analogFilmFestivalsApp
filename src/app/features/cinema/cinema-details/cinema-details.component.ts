import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  inject,
} from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CinemaDetailsService } from './cinema-details.service';

@Component({
  selector: 'app-cinema',
  templateUrl: './cinema-details.component.html',
  styleUrls: ['./cinema-details.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [CinemaDetailsService],
  standalone: false,
})
export class CinemaDetailsComponent implements OnInit {
  private readonly facade = inject(CinemaDetailsService);
  private readonly route = inject(ActivatedRoute);

  cinema$ = this.facade.cinema$;
  projections$ = this.facade.projections$;
  reports$ = this.facade.reports$;
  events$ = this.facade.events$;
  loading$ = this.facade.loading$;

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      this.facade.setActiveId(params['id']);
    });
  }

  delete(id: string): void {
    this.facade.delete(id);
  }
}
