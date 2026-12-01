import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { Action } from '@ngrx/store';
import { EMPTY, Observable } from 'rxjs';
import { provideTestEnvironment } from 'src/testing/test-providers';
import { ProjectionEffects } from './projection.effects';

describe('ProjectionEffects', () => {
  const actions$: Observable<Action> = EMPTY;
  let effects: ProjectionEffects;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        ...provideTestEnvironment(),
        ProjectionEffects,
        provideMockActions(() => actions$),
      ],
    });

    effects = TestBed.inject(ProjectionEffects);
  });

  it('should be created', () => {
    expect(effects).toBeTruthy();
  });
});
