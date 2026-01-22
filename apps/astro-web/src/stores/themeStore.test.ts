/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-require-imports */
import { beforeEach, describe, expect, it, mock } from 'bun:test';

// Mock environment
class LocalStorageMock {
  store: Record<string, string> = {};
  getItem(key: string) { return this.store[key] || null; }
  setItem(key: string, value: string) { this.store[key] = String(value); }
  clear() { this.store = {}; }
  removeItem(key: string) { delete this.store[key]; }
}

const mockDocument = {
  documentElement: {
    attributes: {} as Record<string, string>,
    setAttribute(name: string, value: string) {
      this.attributes[name] = value;
    },
    getAttribute(name: string) {
      return this.attributes[name] || null;
    }
  }
};

let mediaQueryListener: ((e: { matches: boolean }) => void) | null = null;
const mockMediaQuery = {
  matches: false,
  addEventListener: mock((name: string, cb: any) => {
    if (name === 'change') mediaQueryListener = cb;
  }),
  removeEventListener: mock(() => {}),
};

const mockWindow = {
  dispatchEvent: mock(() => {}),
  matchMedia: mock((query: string) => {
    if (query === '(prefers-color-scheme: dark)') {
      return mockMediaQuery;
    }
    return { matches: false, addEventListener: () => {}, removeEventListener: () => {} };
  }),
};

global.localStorage = new LocalStorageMock() as any;
global.document = mockDocument as any;
global.window = mockWindow as any;

const THEME_KEY = 'education-platform-theme';

describe('themeStore', () => {
  beforeEach(() => {
    localStorage.clear();
    mockDocument.documentElement.attributes = {};
    mediaQueryListener = null;
    mockMediaQuery.matches = false;
    
    // Clear require cache to re-initialize the store for each test if needed
    // In Bun, we can use this to re-run top-level side effects
    delete require.cache[require.resolve('./themeStore')];
  });

  it('should initialize with default theme light if no preference exists', () => {
    const { themeStore } = require('./themeStore');
    expect(themeStore.get()).toBe('light');
  });

  it('should initialize with dark if system preference is dark', () => {
    mockMediaQuery.matches = true;
    const { themeStore } = require('./themeStore');
    expect(themeStore.get()).toBe('dark');
  });

  it('should initialize with saved theme from localStorage', () => {
    localStorage.setItem(THEME_KEY, JSON.stringify({ state: { theme: 'high-contrast' } }));
    const { themeStore } = require('./themeStore');
    expect(themeStore.get()).toBe('high-contrast');
  });

  it('should toggle through themes: light -> dark -> high-contrast -> light', () => {
    const { themeStore, toggleTheme } = require('./themeStore');
    themeStore.set('light');
    
    toggleTheme();
    expect(themeStore.get()).toBe('dark');
    
    toggleTheme();
    expect(themeStore.get()).toBe('high-contrast');
    
    toggleTheme();
    expect(themeStore.get()).toBe('light');
  });

  it('should persist theme to localStorage when toggled', () => {
    const { themeStore, toggleTheme } = require('./themeStore');
    themeStore.set('light');
    
    toggleTheme(); // light -> dark
    const saved = localStorage.getItem(THEME_KEY);
    expect(saved).not.toBeNull();
    const parsed = JSON.parse(saved!);
    expect(parsed.state.theme).toBe('dark');
  });

  it('should update document attribute and dispatch event when theme changes', () => {
    const { themeStore } = require('./themeStore');
    themeStore.set('dark');
    
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    expect(mockWindow.dispatchEvent).toHaveBeenCalled();
  });

  it('should respond to system theme changes if no user preference exists', () => {
    require('./themeStore'); // Initialize and register listener
    const { themeStore } = require('./themeStore');
    
    expect(mediaQueryListener).not.toBeNull();
    
    // Simulate system change to dark
    mediaQueryListener!({ matches: true });
    expect(themeStore.get()).toBe('dark');
    
    // Simulate system change to light
    mediaQueryListener!({ matches: false });
    expect(themeStore.get()).toBe('light');
  });

  it('should NOT respond to system theme changes if user preference exists', () => {
    localStorage.setItem(THEME_KEY, JSON.stringify({ state: { theme: 'high-contrast' } }));
    require('./themeStore');
    const { themeStore } = require('./themeStore');
    
    expect(themeStore.get()).toBe('high-contrast');
    
    // Simulate system change to dark
    mediaQueryListener!({ matches: true });
    // Should remain high-contrast
    expect(themeStore.get()).toBe('high-contrast');
  });

  it('should handle invalid theme value in localStorage gracefully', () => {
    localStorage.setItem(THEME_KEY, JSON.stringify({ state: { theme: 'invalid-theme' } }));
    const { themeStore } = require('./themeStore');
    // Should fall back to default (light)
    expect(themeStore.get()).toBe('light');
  });

  it('should handle corrupted JSON in localStorage gracefully', () => {
    localStorage.setItem(THEME_KEY, 'corrupted-non-json-data');
    const { themeStore } = require('./themeStore');
    // Should fall back to default (light)
    expect(themeStore.get()).toBe('light');
  });
});
