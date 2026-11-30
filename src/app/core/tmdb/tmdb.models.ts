export interface TmdbPagedResponse<T> {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
}

export interface TmdbMovieSummary {
  id: number;
  title: string;
  original_title: string;
  overview: string;
  release_date: string;
  poster_path: string | null;
  backdrop_path: string | null;
  vote_average: number;
  vote_count: number;
  genre_ids: number[];
}

export interface TmdbMovieDetail extends TmdbMovieSummary {
  runtime: number | null;
  tagline: string | null;
  status: string;
  genres: { id: number; name: string }[];
}
