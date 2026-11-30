export interface TmdbConfig {
  baseUrl: string;
  imageBaseUrl: string;
  bearerToken: string;
  defaultLanguage: string;
}

export const TMDB_CONFIG: TmdbConfig = {
  baseUrl: 'https://api.themoviedb.org/3',
  imageBaseUrl: 'https://image.tmdb.org/t/p',
  bearerToken: '05180a707de5ada5dc9a38cd1f8da87b',
  defaultLanguage: 'de-DE',
};
