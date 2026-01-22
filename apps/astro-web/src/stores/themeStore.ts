import { atom } from 'nanostores';

export type Theme = 'light' | 'dark' | 'high-contrast';

const THEME_KEY = 'education-platform-theme';

export const themeStore = atom<Theme>('light');

/**
 * Toggles the theme through available variants: light -> dark -> high-contrast -> light.
 * Manually toggling the theme saves the preference to localStorage.
 */
export function toggleTheme() {
  const currentTheme = themeStore.get();
  let newTheme: Theme;
  
  if (currentTheme === 'light') {
    newTheme = 'dark';
  } else if (currentTheme === 'dark') {
    newTheme = 'high-contrast';
  } else {
    newTheme = 'light';
  }
  
  // Update localStorage when manually toggled to persist user choice
  if (typeof localStorage !== 'undefined') {
    const state = { state: { theme: newTheme } };
    localStorage.setItem(THEME_KEY, JSON.stringify(state));
  }
  
  themeStore.set(newTheme);
}

// Global subscription to keep DOM and events in sync with the store
if (typeof window !== 'undefined') {
  themeStore.subscribe((newTheme) => {
    document.documentElement.setAttribute('data-theme', newTheme);
    
    // Dispatch event for components or scripts not using Nano Stores
    window.dispatchEvent(new CustomEvent('theme-change', { 
      detail: { theme: newTheme } 
    }));
  });

  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

  /**
   * Initializes theme based on:
   * 1. Saved localStorage preference
   * 2. System preference (prefers-color-scheme)
   * 3. Default ('light')
   */
  const getInitialTheme = (): Theme => {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        const theme = parsed?.state?.theme;
        if (theme === 'light' || theme === 'dark' || theme === 'high-contrast') {
          return theme;
        }
      } catch (e) {
        console.error('Error parsing theme from localStorage', e);
      }
    }
    return mediaQuery.matches ? 'dark' : 'light';
  };

  // Set initial theme
  themeStore.set(getInitialTheme());

  /**
   * Listen for system theme changes in real-time.
   * Only updates the store if the user hasn't explicitly set a preference.
   */
  mediaQuery.addEventListener('change', (e) => {
    const hasUserPreference = !!localStorage.getItem(THEME_KEY);
    if (!hasUserPreference) {
      themeStore.set(e.matches ? 'dark' : 'light');
    }
  });
}
