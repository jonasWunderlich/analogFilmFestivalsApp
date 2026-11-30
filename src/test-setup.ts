// Global setup for the Vitest unit tests (jsdom environment).

// jsdom does not implement ResizeObserver, which OpenLayers' Map relies on.
if (typeof globalThis.ResizeObserver === 'undefined') {
  globalThis.ResizeObserver = class {
    observe(): void {}
    unobserve(): void {}
    disconnect(): void {}
  } as unknown as typeof ResizeObserver;
}
