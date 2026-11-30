import { HttpHandlerFn, HttpRequest } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { authInterceptor } from './auth.interceptor';
import { AuthService } from './auth.service';

describe('authInterceptor', () => {
  const request = new HttpRequest('GET', '/api/test');
  let next: jasmine.Spy<HttpHandlerFn>;

  function setup(isAuthenticated: boolean) {
    TestBed.configureTestingModule({
      providers: [{ provide: AuthService, useValue: { isAuthenticated } }],
    });
    next = jasmine.createSpy('next').and.returnValue(of());
    TestBed.runInInjectionContext(() => authInterceptor(request, next));
    return next.calls.mostRecent().args[0] as HttpRequest<unknown>;
  }

  it('should add the bearer header when authenticated', () => {
    expect(setup(true).headers.get('Authorization')).toMatch(/^Bearer /);
  });

  it('should leave the request untouched when not authenticated', () => {
    expect(setup(false).headers.has('Authorization')).toBeFalse();
  });
});
