import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Auditorium } from 'src/app/core/_models/auditorium';

@Component({
  selector: 'app-auditorium-list',
  templateUrl: './auditorium-list.component.html',
  styleUrls: ['./auditorium-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [],
})
export class AuditoriumListComponent {
  readonly auditoriums = input<Auditorium[]>([]);
}
