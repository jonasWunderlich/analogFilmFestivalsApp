import { Directive, HostListener, input, output } from '@angular/core';

@Directive({
  selector: '[appConfirm]',
  standalone: true,
})
export class ConfirmDirective {
  readonly confirmText = input<string>(undefined, { alias: 'appConfirm' });
  readonly confirm = output<void>();

  @HostListener('click') onClick() {
    if (window.confirm(this.confirmText())) {
      this.confirm.emit();
    }
  }
}
