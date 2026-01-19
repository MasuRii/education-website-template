import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { useLocalStorage } from '../useLocalStorage';

describe('useLocalStorage', () => {
  const key = 'test-key';
  const initialValue = { name: 'Initial' };

  beforeEach(() => {
    window.localStorage.clear();
    vi.clearAllMocks();
  });

  afterEach(() => {
    window.localStorage.clear();
  });

  it('should initialize with value from localStorage if available', () => {
    const storedValue = { name: 'Stored' };
    window.localStorage.setItem(key, JSON.stringify(storedValue));

    const { result } = renderHook(() => useLocalStorage(key, initialValue));

    expect(result.current[0]).toEqual(storedValue);
  });

  it('should initialize with initialValue if localStorage is empty', () => {
    const { result } = renderHook(() => useLocalStorage(key, initialValue));

    expect(result.current[0]).toEqual(initialValue);
  });

  it('should update localStorage when value is changed', () => {
    const newValue = { name: 'New' };
    const { result } = renderHook(() => useLocalStorage(key, initialValue));

    act(() => {
      result.current[1](newValue);
    });

    expect(result.current[0]).toEqual(newValue);
    expect(window.localStorage.getItem(key)).toBe(JSON.stringify(newValue));
  });

  it('should handle functional updates', () => {
    const { result } = renderHook(() => useLocalStorage(key, 0));

    act(() => {
      result.current[1]((prev) => prev + 1);
    });

    expect(result.current[0]).toBe(1);
    expect(window.localStorage.getItem(key)).toBe('1');
  });

  it('should update when another instance changes the value (same tab)', () => {
    const { result } = renderHook(() => useLocalStorage(key, initialValue));

    const newValue = { name: 'Updated in same tab' };

    act(() => {
      window.localStorage.setItem(key, JSON.stringify(newValue));
      window.dispatchEvent(new Event('local-storage'));
    });

    expect(result.current[0]).toEqual(newValue);
  });

  it('should update when localStorage changes from another tab', () => {
    const { result } = renderHook(() => useLocalStorage(key, initialValue));

    const newValue = { name: 'Updated in another tab' };

    act(() => {
      window.localStorage.setItem(key, JSON.stringify(newValue));
      // In JSDOM, setting item manually doesn't fire 'storage' event, so we dispatch it manually
      window.dispatchEvent(
        new StorageEvent('storage', {
          key,
          newValue: JSON.stringify(newValue),
          storageArea: window.localStorage,
        })
      );
    });

    expect(result.current[0]).toEqual(newValue);
  });

  it('should handle JSON parse error', () => {
    window.localStorage.setItem(key, 'invalid-json');
    const consoleWarnSpy = vi
      .spyOn(console, 'warn')
      .mockImplementation(() => {});

    const { result } = renderHook(() => useLocalStorage(key, initialValue));

    expect(result.current[0]).toEqual(initialValue);
    expect(consoleWarnSpy).toHaveBeenCalled();

    consoleWarnSpy.mockRestore();
  });

  it('should handle localStorage setItem error', () => {
    const consoleWarnSpy = vi
      .spyOn(console, 'warn')
      .mockImplementation(() => {});
    const setItemSpy = vi
      .spyOn(Storage.prototype, 'setItem')
      .mockImplementation(() => {
        throw new Error('Quota exceeded');
      });

    const { result } = renderHook(() => useLocalStorage(key, initialValue));

    act(() => {
      result.current[1]({ name: 'Error' });
    });

    expect(consoleWarnSpy).toHaveBeenCalled();

    consoleWarnSpy.mockRestore();
    setItemSpy.mockRestore();
  });
});
