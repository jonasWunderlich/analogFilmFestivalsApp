import {
  computed,
  Directive,
  input,
  linkedSignal,
  output,
  WritableSignal,
} from '@angular/core';

/**
 * Base for the create/edit forms of all content types.
 *
 * Subclasses build a Signal Form on top of {@link createModel}: the model is
 * re-seeded whenever a new `inputValue` arrives (edit mode) and otherwise
 * starts from the given defaults (create mode).
 */
@Directive()
export abstract class GenericContentFormComponent<
  T extends { id: string },
  TC,
> {
  readonly inputValue = input<T>();
  readonly submitEvent = output<TC>();
  readonly deleteEvent = output<T>();

  readonly editMode = computed(() => !!this.inputValue()?.id);

  /**
   * Creates the writable form model. Only the keys of `defaults` are taken
   * from `inputValue`, and `null`/`undefined` fall back to the default, so
   * every field always has a defined value.
   */
  protected createModel<M extends object>(
    defaults: M,
    fromInput: (value: T) => Partial<M> = (value) =>
      value as unknown as Partial<M>,
  ): WritableSignal<M> {
    return linkedSignal(() => {
      const value = this.inputValue();
      return value ? mergeDefined(defaults, fromInput(value)) : { ...defaults };
    });
  }

  delete() {
    const inputValue = this.inputValue();
    if (this.editMode() && inputValue) {
      this.deleteEvent.emit(inputValue);
    }
  }
}

export function mergeDefined<M extends object>(
  defaults: M,
  source: Partial<M>,
): M {
  const result = { ...defaults };
  for (const key of Object.keys(defaults) as (keyof M)[]) {
    const value = source[key];
    if (value !== undefined && value !== null) {
      result[key] = value as M[keyof M];
    }
  }
  return result;
}
