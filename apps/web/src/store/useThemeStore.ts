import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Theme = 'light' | 'dark';

interface ThemeState {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

/**
 * Store for managing the application theme (light/dark mode).
 * Persists the user preference to localStorage and respects system settings on initial load.
 */
export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      // Initial theme based on system preference
      theme: (typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches) 
        ? 'dark' 
        : 'light',
      
      setTheme: (theme) => set({ theme }),
      
      toggleTheme: () =>
        set((state) => ({
          theme: state.theme === 'light' ? 'dark' : 'light',
        })),
    }),
    {
      name: 'education-platform-theme',
    }
  )
);

export default useThemeStore;
