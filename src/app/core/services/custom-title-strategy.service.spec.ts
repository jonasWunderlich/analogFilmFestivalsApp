import { TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { TitleStrategy } from '@angular/router';
import { CustomTitleStrategy } from './custom-title-strategy.service';

describe('CustomTitleStrategy', () => {
  let strategy: CustomTitleStrategy;
  let title: Title;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        CustomTitleStrategy,
        { provide: TitleStrategy, useExisting: CustomTitleStrategy },
      ],
    });
    strategy = TestBed.inject(CustomTitleStrategy);
    title = TestBed.inject(Title);
  });

  it('should be created', () => {
    expect(strategy).toBeTruthy();
  });

  it('should append the app title to the route title', () => {
    vi.spyOn(strategy, 'buildTitle').mockReturnValue('Kinos');
    strategy.updateTitle({} as never);
    expect(title.getTitle()).toBe('Kinos | analogkino.net');
  });

  it('should fall back to the app title', () => {
    vi.spyOn(strategy, 'buildTitle').mockReturnValue(undefined);
    strategy.updateTitle({} as never);
    expect(title.getTitle()).toBe('analogkino.net');
  });
});
