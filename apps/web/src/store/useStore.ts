import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AppState {
  isHydrated: boolean;
  setHydrated: (state: boolean) => void;
  version: string;
}

/**
 * Main application store for global state.
 * Uses persistence middleware to save state to localStorage.
 */
export const useStore = create<AppState>()(
  persist(
    (set) => ({
      isHydrated: false,
      version: '1.0.0',
      setHydrated: (state) => set({ isHydrated: state }),
    }),
    {
      name: 'education-website-storage',
      onRehydrateStorage: (state) => {
        return () => state?.setHydrated(true);
      },
    }
  )
);

export default useStore;
