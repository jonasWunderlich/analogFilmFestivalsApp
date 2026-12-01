import {
  Directive,
  OnDestroy,
  TemplateRef,
  ViewContainerRef,
  inject,
} from '@angular/core';
import { Subject, takeUntil } from 'rxjs';
import { AuthService } from '../services/auth.service';

@Directive({
  selector: '[appLoggedinOnly]',
  standalone: true,
})
export class LoggedinOnlyDirective implements OnDestroy {
  private readonly authService = inject(AuthService);
  private readonly template = inject<TemplateRef<unknown>>(TemplateRef);
  private readonly container = inject(ViewContainerRef);

  private destroy$ = new Subject<void>();

  constructor() {
    this.authService.isAuthenticated$
      .pipe(takeUntil(this.destroy$))
      .subscribe((isAuthenticated) => {
        if (isAuthenticated) {
          this.container.createEmbeddedView(this.template);
        } else {
          this.container.clear();
        }
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
  }
}
