/**
 * Minimal browser/DOM mock for running simulation & core modules headlessly in Node/Vitest.
 */
export function installDomMock() {
  if (typeof globalThis.localStorage === 'undefined') {
    const store = new Map();
    globalThis.localStorage = {
      getItem: (k) => (store.has(k) ? store.get(k) : null),
      setItem: (k, v) => store.set(k, String(v)),
      removeItem: (k) => store.delete(k),
      clear: () => store.clear()
    };
  }

  if (typeof globalThis.matchMedia === 'undefined') {
    globalThis.matchMedia = () => ({ matches: false });
  }

  if (typeof globalThis.document === 'undefined') {
    const makeEl = () => ({
      hidden: true,
      innerHTML: '',
      textContent: '',
      className: '',
      dataset: {},
      style: { setProperty: () => {} },
      classList: { toggle: () => {}, add: () => {}, remove: () => {} },
      setAttribute: () => {},
      appendChild: () => {},
      remove: () => {},
      focus: () => {},
      addEventListener: () => {}
    });

    globalThis.document = {
      documentElement: { lang: 'en', dataset: {} },
      querySelector: () => null,
      querySelectorAll: () => [],
      createElement: () => makeEl(),
      addEventListener: () => {}
    };
  }
}
