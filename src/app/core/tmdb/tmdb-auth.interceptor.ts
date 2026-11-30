import { HttpInterceptorFn } from '@angular/common/http';
import { TMDB_CONFIG } from './tmdb.config';

export const tmdbAuthInterceptor: HttpInterceptorFn = (req, next) => {
  if (!req.url.startsWith(TMDB_CONFIG.baseUrl)) {
    return next(req);
  }

  const authorizedReq = req.clone({
    setHeaders: {
      Authorization: `Bearer ${TMDB_CONFIG.bearerToken}`,
      Accept: 'application/json',
    },
  });

  return next(authorizedReq);
};
