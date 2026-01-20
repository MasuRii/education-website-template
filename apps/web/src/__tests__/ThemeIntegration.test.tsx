import { act, render, waitFor } from '@testing-library/react';
import React from 'react';
import { beforeEach, describe, expect, it } from 'vitest';

import { ThemeProvider } from '../components/Layout/ThemeProvider';
import { useThemeStore } from '../store/useThemeStore';

describe('Theme Integration', () => {
  beforeEach(() => {
    localStorage.clear();
    // Explicitly reset the store state to light mode
    useThemeStore.setState({ theme: 'light' });
    document.documentElement.removeAttribute('data-theme');
  });

  describe('6.3.1 Theme Persistence', () => {
    it('should persist theme across simulated reloads via localStorage', async () => {
      // 1. Initially it should be light (set in beforeEach)
      render(
        <ThemeProvider>
          <div />
        </ThemeProvider>
      );
      
      await waitFor(() => {
        expect(document.documentElement.getAttribute('data-theme')).toBe('light');
      });

      // 2. Change theme to dark and verify it's saved to localStorage
      await act(async () => {
        useThemeStore.getState().setTheme('dark');
      });

      await waitFor(() => {
        expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
      });
      
      // Verify it's in localStorage
      const storedValue = localStorage.getItem('education-platform-theme');
      expect(storedValue).not.toBeNull();
      expect(JSON.parse(storedValue!).state.theme).toBe('dark');

      // 3. "Simulate reload"
      // We'll set a different value in localStorage and then rehydrate to see if it picks it up
      await act(async () => {
        localStorage.setItem('education-platform-theme', JSON.stringify({
          state: { theme: 'light' },
          version: 0
        }));
        await useThemeStore.persist.rehydrate();
      });

      await waitFor(() => {
        expect(document.documentElement.getAttribute('data-theme')).toBe('light');
      });

      // Now set it back to dark in storage and rehydrate
      await act(async () => {
        localStorage.setItem('education-platform-theme', JSON.stringify({
          state: { theme: 'dark' },
          version: 0
        }));
        await useThemeStore.persist.rehydrate();
      });

      await waitFor(() => {
        expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
      });
    });
  });
});
