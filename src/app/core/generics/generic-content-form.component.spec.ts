import { mergeDefined } from './generic-content-form.component';

describe('mergeDefined', () => {
  it('should take only known keys and keep defaults for null/undefined', () => {
    const result = mergeDefined({ title: '', city: 'Leipzig', seats: 0 }, {
      title: 'Kino',
      city: undefined,
      seats: null as unknown as number,
      id: 'x',
    } as never);
    expect(result).toEqual({ title: 'Kino', city: 'Leipzig', seats: 0 });
  });
});
