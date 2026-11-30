import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from './auth.service';

export const authInterceptor: HttpInterceptorFn = (request, next) => {
  const auth = inject(AuthService);
  // TODO: Build real intercepter logic
  const TOKEN = '123';
  if (auth.isAuthenticated) {
    return next(
      request.clone({
        setHeaders: {
          Authorization: `Bearer ${TOKEN}`,
        },
      }),
    );
  }
  return next(request);
};
