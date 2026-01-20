import { create } from 'zustand';
import { createJSONStorage, persist, StateStorage } from 'zustand/middleware';

export type Theme = 'light' | 'dark';

interface ThemeState {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

/**
 * Custom storage with error handling for localStorage.
 * Prevents crashes if localStorage is disabled or throws errors.
 */
const customStorage: StateStorage = {
  getItem: (name: string): string | null => {
    try {
      return localStorage.getItem(name);
    } catch (error) {
      console.error(`Error reading from localStorage for ${name}:`, error);
      return null;
    }
  },
  setItem: (name: string, value: string): void => {
    try {
      localStorage.setItem(name, value);
    } catch (error) {
      console.error(`Error writing to localStorage for ${name}:`, error);
    }
  },
  removeItem: (name: string): void => {
    try {
      localStorage.removeItem(name);
    } catch (error) {
      console.error(`Error removing from localStorage for ${name}:`, error);
    }
  },
};

/**
 * Helper to get the initial theme from localStorage or system preference.
 * Used for immediate sync before React hydration.
 */
const getInitialTheme = (): Theme => {
  if (typeof window === 'undefined') return 'light';

  try {
    const saved = localStorage.getItem('education-platform-theme');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed?.state?.theme) {
        return parsed.state.theme;
      }
    }
  } catch {
    // Ignore localStorage errors, fall back to system preference
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

/**
 * Store for managing the application theme (light/dark mode).
 * Persists the user preference to localStorage with error handling
 * and respects system settings on initial load.
 */
export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      // Initial theme
      theme: getInitialTheme(),
      
      setTheme: (theme) => set({ theme }),
      
      toggleTheme: () =>
        set((state) => ({
          theme: state.theme === 'light' ? 'dark' : 'light',
        })),
    }),
    {
      name: 'education-platform-theme',
      storage: createJSONStorage(() => customStorage),
      onRehydrateStorage: () => (state) => {
        // Ensure theme is synced immediately after hydration
        if (state) {
          document.documentElement.setAttribute('data-theme', state.theme);
        }
      },
    }
  )
);

/**
 * Initializes system theme listeners.
 * Exported for testing purposes.
 */
export const initThemeListeners = () => {
  if (typeof window === 'undefined') return;

  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
  
  const handleChange = (e: MediaQueryListEvent | MediaQueryList) => {
    useThemeStore.getState().setTheme(e.matches ? 'dark' : 'light');
  };

  if (mediaQuery.addEventListener) {
    mediaQuery.addEventListener('change', handleChange);
  } else {
    mediaQuery.addListener(handleChange);
  }
};

// Initialize listeners
initThemeListeners();

// Immediate sync for document attribute to prevent FOUC/flashing
if (typeof window !== 'undefined') {
  document.documentElement.setAttribute('data-theme', getInitialTheme());
}

export default useThemeStore;
