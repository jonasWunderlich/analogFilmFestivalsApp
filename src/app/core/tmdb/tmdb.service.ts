import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { forkJoin, Observable } from 'rxjs';
import { TMDB_CONFIG } from './tmdb.config';
import {
  TmdbMovieDetail,
  TmdbMovieSummary,
  TmdbPagedResponse,
} from './tmdb.models';

export type TmdbImageSize = 'w185' | 'w342' | 'w500' | 'w780' | 'original';

@Injectable({ providedIn: 'root' })
export class TmdbService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = TMDB_CONFIG.baseUrl;

  searchMovies(
    query: string,
    page = 1,
    language = TMDB_CONFIG.defaultLanguage,
  ): Observable<TmdbPagedResponse<TmdbMovieSummary>> {
    const params = new HttpParams()
      .set('query', query.trim())
      .set('page', page)
      .set('language', language)
      .set('include_adult', false);

    return this.http.get<TmdbPagedResponse<TmdbMovieSummary>>(
      `${this.baseUrl}/search/movie`,
      { params },
    );
  }

  getPopularMovies(
    page = 1,
    language = TMDB_CONFIG.defaultLanguage,
  ): Observable<TmdbPagedResponse<TmdbMovieSummary>> {
    const params = new HttpParams().set('page', page).set('language', language);

    return this.http.get<TmdbPagedResponse<TmdbMovieSummary>>(
      `${this.baseUrl}/movie/popular`,
      { params },
    );
  }

  getMovieDetails(
    movieId: number,
    language = TMDB_CONFIG.defaultLanguage,
  ): Observable<TmdbMovieDetail> {
    const params = new HttpParams().set('language', language);

    return this.http.get<TmdbMovieDetail>(`${this.baseUrl}/movie/${movieId}`, {
      params,
    });
  }

  buildImageUrl(
    path: string | null,
    size: TmdbImageSize = 'w500',
  ): string | null {
    if (!path) {
      return null;
    }
    return `${TMDB_CONFIG.imageBaseUrl}/${size}${path}`;
  }

  getListOfMovies(ids: number[]): Observable<(TmdbMovieDetail | null)[]> {
    const observableArray = ids.map((movieId) => this.getMovieDetails(movieId));
    return forkJoin(observableArray);
  }
}
