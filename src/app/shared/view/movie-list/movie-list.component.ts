import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { TmdbMovieDetail } from 'src/app/core/tmdb/tmdb.models';

import { TooltipDirective } from '../../ui/tooltip/tooltip.directive';

@Component({
  selector: 'app-movie-list',
  templateUrl: './movie-list.component.html',
  styleUrls: ['./movie-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TooltipDirective],
})
export class MovieListComponent {
  private _movies: TmdbMovieDetail[] = [];

  @Input()
  set movies(value: TmdbMovieDetail[] | undefined) {
    if (value) {
      this._movies = value;
    }
  }
  get movies() {
    return this._movies;
  }
}
