import { atom } from 'nanostores';

const REDUCED_MOTION_KEY = 'education-platform-reduced-motion';

export const reducedMotionStore = atom<boolean>(false);

/**
 * Toggles the reduced motion setting.
 * Saves preference to localStorage to persist user choice.
 */
export function toggleReducedMotion() {
  const currentValue = reducedMotionStore.get();
  const newValue = !currentValue;
  
  if (typeof localStorage !== 'undefined') {
    localStorage.setItem(REDUCED_MOTION_KEY, JSON.stringify(newValue));
  }
  
  reducedMotionStore.set(newValue);
}

// Global subscription to keep DOM in sync with the store
if (typeof window !== 'undefined') {
  reducedMotionStore.subscribe((reduced) => {
    if (reduced) {
      document.documentElement.classList.add('reduce-motion');
      document.documentElement.setAttribute('data-reduced-motion', 'true');
    } else {
      document.documentElement.classList.remove('reduce-motion');
      document.documentElement.removeAttribute('data-reduced-motion');
    }
    
    // Dispatch event for components or scripts not using Nano Stores
    window.dispatchEvent(new CustomEvent('accessibility-change', { 
      detail: { reducedMotion: reduced } 
    }));
  });

  const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  /**
   * Initializes reduced motion based on:
   * 1. Saved localStorage preference
   * 2. System preference (prefers-reduced-motion)
   * 3. Default (false)
   */
  const getInitialReducedMotion = (): boolean => {
    const saved = localStorage.getItem(REDUCED_MOTION_KEY);
    if (saved !== null) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Error parsing reduced motion from localStorage', e);
      }
    }
    return mediaQuery.matches;
  };

  // Set initial reduced motion
  reducedMotionStore.set(getInitialReducedMotion());

  /**
   * Listen for system preference changes in real-time.
   * Only updates the store if the user hasn't explicitly set a preference.
   */
  mediaQuery.addEventListener('change', (e) => {
    const hasUserPreference = localStorage.getItem(REDUCED_MOTION_KEY) !== null;
    if (!hasUserPreference) {
      reducedMotionStore.set(e.matches);
    }
  });
}
