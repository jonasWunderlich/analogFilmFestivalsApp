import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  inject,
} from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PushPipe } from '@ngrx/component';
import { Cinema, CinemaCreate } from 'src/app/core/_models/cinema';
import { CinemaFormComponent } from '../cinema-form/cinema-form.component';
import { CinemaEditService } from './cinema-edit.service';

@Component({
  selector: 'app-cinema-edit',
  templateUrl: './cinema-edit.component.html',
  styleUrls: ['./cinema-edit.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [CinemaEditService],
  imports: [CinemaFormComponent, PushPipe],
})
export class CinemaEditComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly service = inject(CinemaEditService);

  cinema$ = this.service.activeCinema$;

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      this.service.setActiveId(params['id']);
    });
  }

  delete(cinema: Cinema) {
    this.service.delete(cinema.id);
  }

  update(item: CinemaCreate) {
    this.service.update(item);
  }
}
