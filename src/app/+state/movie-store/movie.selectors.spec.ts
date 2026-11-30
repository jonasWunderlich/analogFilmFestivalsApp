import * as fromMovie from './movie.reducer';
import { selectMovieState } from './movie.selectors';

describe('Movie Selectors', () => {
  it('should select the feature state', () => {
    const result = selectMovieState({
      [fromMovie.movieFeatureKey]: fromMovie.initialState,
    });

    expect(result).toEqual(fromMovie.initialState);
  });
});
