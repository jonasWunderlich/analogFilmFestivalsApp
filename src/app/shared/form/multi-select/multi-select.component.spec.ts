import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { form, FormField } from '@angular/forms/signals';
import { MultiSelectComponent } from './multi-select.component';

@Component({
  standalone: true,
  imports: [FormField, MultiSelectComponent],
  template: `
    <app-multi-select
      [formField]="testForm.sound"
      label="Tontechnik"
      [options]="options"
    />
  `,
})
class TestFormHostComponent {
  options = [
    { id: 'mono', label: 'Mono' },
    { id: 'stereo', label: 'Stereo' },
    { id: '5.1', label: '5.1' },
  ];
  readonly model = signal({ sound: ['mono', 'stereo'] });
  readonly testForm = form(this.model);
}

describe('MultiSelectComponent', () => {
  let component: MultiSelectComponent;
  let fixture: ComponentFixture<MultiSelectComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MultiSelectComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(MultiSelectComponent);
    fixture.componentRef.setInput('label', 'Tontechnik');
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should toggle popup when clicking the combobox trigger', async () => {
    fixture.componentRef.setInput('options', [
      { id: 'mono', label: 'Mono' },
      { id: 'stereo', label: 'Stereo' },
    ]);
    await fixture.whenStable();

    const trigger = fixture.nativeElement.querySelector(
      '.multi-select',
    ) as HTMLElement;
    expect(component.popupExpanded()).toBe(false);

    trigger.click();
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(component.popupExpanded()).toBe(true);
    expect(trigger.getAttribute('aria-expanded')).toBe('true');

    const options = document.querySelectorAll('[role="option"]');
    expect(options.length).toBe(2);

    (options[0] as HTMLElement).click();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(component.value()).toEqual(['mono']);
    expect(component.displayValue()).toBe('Mono');

    (options[1] as HTMLElement).click();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(component.value()).toEqual(['mono', 'stereo']);
    expect(component.displayValue()).toBe('Mono + 1 weitere');
  });

  it('should support initial multiple values and toggle them on click', async () => {
    fixture.componentRef.setInput('options', [
      { id: 'mono', label: 'Mono' },
      { id: 'stereo', label: 'Stereo' },
      { id: '5.1', label: '5.1' },
    ]);
    fixture.componentRef.setInput('value', ['mono', 'stereo']);
    await fixture.whenStable();

    expect(component.displayValue()).toBe('Mono + 1 weitere');

    const trigger = fixture.nativeElement.querySelector(
      '.multi-select',
    ) as HTMLElement;
    trigger.click();
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    const options = document.querySelectorAll('[role="option"]');
    expect(options[0].getAttribute('aria-selected')).toBe('true');
    expect(options[1].getAttribute('aria-selected')).toBe('true');
    expect(options[2].getAttribute('aria-selected')).toBe('false');

    (options[2] as HTMLElement).click();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(component.value()).toEqual(['mono', 'stereo', '5.1']);
    expect(options[2].getAttribute('aria-selected')).toBe('true');
  });

  it('should update Signal Form field with multiple selected values', async () => {
    const hostFixture = TestBed.createComponent(TestFormHostComponent);
    hostFixture.detectChanges();
    await hostFixture.whenStable();

    const trigger = hostFixture.nativeElement.querySelector(
      '.multi-select',
    ) as HTMLElement;
    trigger.click();
    hostFixture.detectChanges();
    await hostFixture.whenStable();
    hostFixture.detectChanges();

    const options = document.querySelectorAll('[role="option"]');
    expect(options.length).toBe(3);

    (options[2] as HTMLElement).click();
    hostFixture.detectChanges();
    await hostFixture.whenStable();

    expect(hostFixture.componentInstance.testForm.sound().value()).toEqual([
      'mono',
      'stereo',
      '5.1',
    ]);

    (options[0] as HTMLElement).click();
    hostFixture.detectChanges();
    await hostFixture.whenStable();

    expect(hostFixture.componentInstance.testForm.sound().value()).toEqual([
      'stereo',
      '5.1',
    ]);
  });

  it('should support keyboard navigation and toggling multiple options', async () => {
    fixture.componentRef.setInput('options', [
      { id: 'mono', label: 'Mono' },
      { id: 'stereo', label: 'Stereo' },
      { id: '5.1', label: '5.1' },
    ]);
    await fixture.whenStable();

    const trigger = fixture.nativeElement.querySelector(
      '.multi-select',
    ) as HTMLElement;
    trigger.click();
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    const options = document.querySelectorAll('.multi-select__option');
    expect(options[0].getAttribute('data-active')).toBe('true');

    trigger.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(component.value()).toEqual(['mono']);
    expect(options[0].getAttribute('aria-selected')).toBe('true');

    trigger.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown' }));
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(options[1].getAttribute('data-active')).toBe('true');

    trigger.dispatchEvent(new KeyboardEvent('keydown', { key: ' ' }));
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(component.value()).toEqual(['mono', 'stereo']);
    expect(options[1].getAttribute('aria-selected')).toBe('true');
  });

  it('should preserve selected state after closing and reopening', async () => {
    fixture.componentRef.setInput('options', [
      { id: 'mono', label: 'Mono' },
      { id: 'stereo', label: 'Stereo' },
    ]);
    await fixture.whenStable();

    const trigger = fixture.nativeElement.querySelector(
      '.multi-select',
    ) as HTMLElement;
    trigger.click();
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    let options = document.querySelectorAll('.multi-select__option');
    (options[0] as HTMLElement).click();
    (options[1] as HTMLElement).click();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(component.value()).toEqual(['mono', 'stereo']);

    // Close
    trigger.click();
    fixture.detectChanges();
    await fixture.whenStable();
    expect(component.popupExpanded()).toBe(false);

    // Reopen
    trigger.click();
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    options = document.querySelectorAll('.multi-select__option');
    expect(options[0].getAttribute('aria-selected')).toBe('true');
    expect(options[1].getAttribute('aria-selected')).toBe('true');
  });
});
