import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { Action } from '@ngrx/store';
import { EMPTY, Observable } from 'rxjs';
import { ProjectionEffects } from './projection.effects';

describe('ProjectionEffects', () => {
  let actions$: Observable<Action> = EMPTY;
  let effects: ProjectionEffects;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [ProjectionEffects, provideMockActions(() => actions$)],
    });

    effects = TestBed.inject(ProjectionEffects);
  });

  it('should be created', () => {
    expect(effects).toBeTruthy();
  });
});
