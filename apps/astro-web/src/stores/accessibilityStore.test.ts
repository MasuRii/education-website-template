import { beforeEach,describe, expect, test } from 'bun:test';

import { reducedMotionStore, toggleReducedMotion } from './accessibilityStore';

describe('accessibilityStore', () => {
  beforeEach(() => {
    // Reset store and localStorage before each test
    reducedMotionStore.set(false);
    if (typeof localStorage !== 'undefined') {
      localStorage.clear();
    }
  });

  test('should initialize with default value', () => {
    expect(reducedMotionStore.get()).toBe(false);
  });

  test('should toggle reduced motion', () => {
    expect(reducedMotionStore.get()).toBe(false);
    toggleReducedMotion();
    expect(reducedMotionStore.get()).toBe(true);
    toggleReducedMotion();
    expect(reducedMotionStore.get()).toBe(false);
  });

  test('should persist to localStorage when toggled', () => {
    if (typeof localStorage !== 'undefined') {
      toggleReducedMotion();
      const saved = localStorage.getItem('education-platform-reduced-motion');
      expect(saved).toBe('true');
    }
  });
});
