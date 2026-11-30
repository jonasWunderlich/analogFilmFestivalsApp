import { loadCinemas } from './cinema.actions';
import * as fromCinema from './cinema.reducer';
import { selectCinemaState } from './cinema.selectors';

describe('Cinema Selectors', () => {
  it('should select the feature state', () => {
    const result = selectCinemaState({
      [fromCinema.cinemaFeatureKey]: fromCinema.initialState,
    });
    expect(result).toEqual(fromCinema.initialState);
  });

  it('should enable loading flag for loadCinemas', () => {
    const newState = fromCinema.reducer(
      fromCinema.initialState,
      loadCinemas(),
    );
    expect(newState.loadingStates.loadingCinemas).toBe(true);
  });
});
