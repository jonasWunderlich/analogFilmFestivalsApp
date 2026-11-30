import {
  Directive,
  EventEmitter,
  HostListener,
  Output,
  input,
} from '@angular/core';

@Directive({
  selector: '[appConfirm]',
  standalone: true,
})
export class ConfirmDirective {
  readonly confirmText = input<string>(undefined, { alias: 'appConfirm' });
  @Output() confirm = new EventEmitter<void>();

  @HostListener('click') onClick() {
    if (window.confirm(this.confirmText())) {
      this.confirm.emit();
    }
  }
}
