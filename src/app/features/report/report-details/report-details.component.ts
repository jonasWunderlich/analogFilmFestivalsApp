import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  inject,
} from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ReportDetailsService } from './report-details.service';

@Component({
  selector: 'app-report-details',
  templateUrl: './report-details.component.html',
  styleUrls: ['./report-details.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [ReportDetailsService],
  standalone: false,
})
export class ReportDetailsComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly facade = inject(ReportDetailsService);

  activeReport$ = this.facade.activeReport$;
  relatedMovies$ = this.facade.relatedMovies$;
  relatedCinema$ = this.facade.relatedCinema$;
  relatedEvent$ = this.facade.relatedEvent$;
  relatedProjections$ = this.facade.relatedProjections$;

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
