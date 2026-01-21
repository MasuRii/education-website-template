/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-require-imports */
import { beforeEach,describe, expect, it } from 'bun:test';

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

const mockWindow = {
  dispatchEvent: () => {},
  matchMedia: () => ({
    matches: false,
    addEventListener: () => {},
    removeEventListener: () => {},
  }),
};

global.localStorage = new LocalStorageMock() as any;
global.document = mockDocument as any;
global.window = mockWindow as any;

// Use require to avoid hoisting issues with mocks
const { themeStore, toggleTheme } = require('./themeStore');

const THEME_KEY = 'education-platform-theme';

describe('themeStore', () => {
  beforeEach(() => {
    localStorage.clear();
    // Clear document attributes manually
    mockDocument.documentElement.attributes = {};
    themeStore.set('light');
  });

  it('should initialize with default theme light', () => {
    expect(themeStore.get()).toBe('light');
  });

  it('should toggle through themes: light -> dark -> high-contrast -> light', () => {
    expect(themeStore.get()).toBe('light');
    
    toggleTheme();
    expect(themeStore.get()).toBe('dark');
    
    toggleTheme();
    expect(themeStore.get()).toBe('high-contrast');
    
    toggleTheme();
    expect(themeStore.get()).toBe('light');
  });

  it('should persist theme to localStorage', () => {
    toggleTheme(); // light -> dark
    const saved = localStorage.getItem(THEME_KEY);
    expect(saved).not.toBeNull();
    const parsed = JSON.parse(saved!);
    expect(parsed.state.theme).toBe('dark');
  });

  it('should update document attribute when theme changes', () => {
    toggleTheme(); // dark
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    
    toggleTheme(); // high-contrast
    expect(document.documentElement.getAttribute('data-theme')).toBe('high-contrast');
  });
});
