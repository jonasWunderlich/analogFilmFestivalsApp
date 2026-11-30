import { HttpRequest } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import type { Mock } from 'vitest';
import { authInterceptor } from './auth.interceptor';
import { AuthService } from './auth.service';

describe('authInterceptor', () => {
  const request = new HttpRequest('GET', '/api/test');
  let next: Mock;

  function setup(isAuthenticated: boolean) {
    TestBed.configureTestingModule({
      providers: [{ provide: AuthService, useValue: { isAuthenticated } }],
    });
    next = vi.fn().mockName('next').mockReturnValue(of());
    TestBed.runInInjectionContext(() => authInterceptor(request, next));
    return vi.mocked(next).mock.lastCall[0] as HttpRequest<unknown>;
  }

  it('should add the bearer header when authenticated', () => {
    expect(setup(true).headers.get('Authorization')).toMatch(/^Bearer /);
  });

  it('should leave the request untouched when not authenticated', () => {
    expect(setup(false).headers.has('Authorization')).toBe(false);
  });
});
