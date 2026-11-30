import { NgFor, NgIf } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { TmdbMovieDetail } from 'src/app/core/tmdb/tmdb.models';
import { TooltipModule } from 'src/app/shared/ui/tooltip/tooltip.module';

@Component({
  selector: 'app-movie-list',
  templateUrl: './movie-list.component.html',
  styleUrls: ['./movie-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [NgFor, NgIf, TooltipModule],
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
