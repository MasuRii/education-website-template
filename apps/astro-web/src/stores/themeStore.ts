import { atom } from 'nanostores';

export type Theme = 'light' | 'dark';

export const themeStore = atom<Theme>('light');

export function toggleTheme() {
  const currentTheme = themeStore.get();
  const newTheme = currentTheme === 'light' ? 'dark' : 'light';
  themeStore.set(newTheme);
  
  // Update document and localStorage for persistence
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-theme', newTheme);
    const state = { state: { theme: newTheme } };
    localStorage.setItem('education-platform-theme', JSON.stringify(state));
    
    // Dispatch event for components not using Nano Stores
    window.dispatchEvent(new CustomEvent('theme-change', { 
      detail: { theme: newTheme } 
    }));
  }
}

// Initialize from localStorage/system preference
if (typeof window !== 'undefined') {
  const getInitialTheme = (): Theme => {
    if (typeof localStorage !== 'undefined' && localStorage.getItem('education-platform-theme')) {
      try {
        const saved = localStorage.getItem('education-platform-theme');
        const parsed = JSON.parse(saved!);
        if (parsed?.state?.theme) {
          return parsed.state.theme;
        }
      } catch (e) {
        console.error('Error parsing theme from localStorage', e);
      }
    }
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light';
  };
  
  themeStore.set(getInitialTheme());
}
