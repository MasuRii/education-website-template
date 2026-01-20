import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { ThemeProvider } from '../components/Layout/ThemeProvider';
import ThemeToggle from '../components/UI/ThemeToggle';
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

  describe('6.3.2 Theme Toggle Re-render', () => {
    it('should update document theme and components when toggled via ThemeToggle', async () => {
      const user = userEvent.setup();
      
      render(
        <ThemeProvider>
          <ThemeToggle />
          <div data-testid="themed-box" className="bg-surface-primary text-text-primary">
            Themed Content
          </div>
        </ThemeProvider>
      );

      // 1. Verify initial state (light)
      expect(document.documentElement.getAttribute('data-theme')).toBe('light');
      expect(screen.getByRole('button', { name: /switch to dark theme/i })).toBeInTheDocument();

      // 2. Click toggle to switch to dark mode
      const toggle = screen.getByRole('button');
      await user.click(toggle);

      // 3. Verify store and document updated
      expect(useThemeStore.getState().theme).toBe('dark');
      await waitFor(() => {
        expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
      });

      // 4. Verify component re-rendered with new accessibility labels
      expect(screen.getByRole('button', { name: /switch to light theme/i })).toBeInTheDocument();
      
      // 5. Toggle back to light mode
      await user.click(toggle);
      expect(useThemeStore.getState().theme).toBe('light');
      await waitFor(() => {
        expect(document.documentElement.getAttribute('data-theme')).toBe('light');
      });
      expect(screen.getByRole('button', { name: /switch to dark theme/i })).toBeInTheDocument();
    });
  });

  describe('6.5.4 Rapid Theme Toggling', () => {
    it('should handle rapid toggling without crashing and end in the correct state', async () => {
      const user = userEvent.setup();
      
      render(
        <ThemeProvider>
          <ThemeToggle />
        </ThemeProvider>
      );

      const toggle = screen.getByRole('button');
      
      // Initial state is light (from beforeEach)
      expect(useThemeStore.getState().theme).toBe('light');

      // Toggle rapidly 10 times
      for (let i = 0; i < 10; i++) {
        await user.click(toggle);
      }

      // 10 toggles from light should result in light (light -> dark -> light -> ...)
      // 1: dark, 2: light, 3: dark, 4: light, 5: dark, 6: light, 7: dark, 8: light, 9: dark, 10: light
      expect(useThemeStore.getState().theme).toBe('light');
      await waitFor(() => {
        expect(document.documentElement.getAttribute('data-theme')).toBe('light');
      });

      // Toggle one more time to be sure
      await user.click(toggle);
      expect(useThemeStore.getState().theme).toBe('dark');
      await waitFor(() => {
        expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
      });
    });
  });

  describe('6.5.7 Empty localStorage', () => {
    it('should default to system preference when localStorage is empty', async () => {
      // 1. Mock matchMedia to return dark mode
      vi.stubGlobal('matchMedia', vi.fn().mockImplementation((query) => ({
        matches: query === '(prefers-color-scheme: dark)',
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })));

      // 2. Clear localStorage
      localStorage.clear();

      // 3. Reset modules to force useThemeStore to re-initialize with the new matchMedia mock
      vi.resetModules();
      const { useThemeStore: freshStore } = await import('../store/useThemeStore');
      const { ThemeProvider: FreshThemeProvider } = await import('../components/Layout/ThemeProvider');
      
      const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

      // 4. Verify it defaults to dark mode (from matchMedia)
      expect(freshStore.getState().theme).toBe('dark');

      render(
        <FreshThemeProvider>
          <div />
        </FreshThemeProvider>
      );

      await waitFor(() => {
        expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
      });

      // 5. Verify no console errors
      expect(consoleSpy).not.toHaveBeenCalled();

      consoleSpy.mockRestore();
      vi.unstubAllGlobals();
    });
  });
});
