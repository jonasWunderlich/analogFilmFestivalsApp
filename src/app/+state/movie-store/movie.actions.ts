import { createAction, props } from '@ngrx/store';
import {
  TmdbMovieDetail,
  TmdbMovieSummary,
} from 'src/app/core/tmdb/tmdb.models';

export const searchMoviesByQuery = createAction(
  '[Movie] Search Movies',
  (query: string) => ({ query }),
);

export const searchMoviesByIds = createAction(
  '[Movie] Load Movies by Id',
  (movieIds: number[]) => ({ movieIds }),
);

export const searchMovieById = createAction(
  '[Movie] Load Movie by Id',
  (id: number) => ({ id }),
);

/* Succes & Error */

export const searchMoviesByQuerySuccess = createAction(
  '[Movie] searched Movies (by query) successfully',
  props<{ movies: TmdbMovieSummary[] | undefined }>(),
);

export const searchMoviesByQueryFailed = createAction(
  '[Movie] searched Movies (by query) failed',
  props<{ error: string }>(),
);

export const searchMovieByIdSuccess = createAction(
  '[Movie] searched one Movies (by id) successfully',
  props<{ movie: TmdbMovieDetail | null }>(),
);

export const searchMovieByIdFailed = createAction(
  '[Movie] searched one Movies (by id) failed',
  props<{ error: string }>(),
);

export const searchMoviesByIdsSuccess = createAction(
  '[Movie] searched multiple Movies (by Array<{id: string}>) successfully',
  props<{ movies: (TmdbMovieDetail | null)[] }>(),
);

export const searchMoviesByIdsFailed = createAction(
  '[Movie] searched multiple Movies (by Array<{id: string}>) failed',
  props<{ error: string }>(),
);
