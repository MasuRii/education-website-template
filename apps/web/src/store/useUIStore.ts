import { create } from 'zustand';

export type Theme = 'light' | 'dark';

export interface Toast {
  id: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  duration?: number;
}

interface UIState {
  // State
  sidebarOpen: boolean;
  modal: {
    isOpen: boolean;
    type: string | null;
    data: unknown;
  };
  theme: Theme;
  toasts: Toast[];

  // Actions
  toggleSidebar: (open?: boolean) => void;
  openModal: (type: string, data?: unknown) => void;
  closeModal: () => void;

  setTheme: (theme: Theme) => void;
  addToast: (toast: Omit<Toast, 'id'>) => void;
  removeToast: (id: string) => void;
}

/**
 * Store for managing global UI state, including sidebar, modals, themes, and notifications.
 */
export const useUIStore = create<UIState>((set) => ({
  // Initial State
  sidebarOpen: false,
  modal: {
    isOpen: false,
    type: null,
    data: null,
  },
  theme: 'light',
  toasts: [],

  // Actions
  toggleSidebar: (open) =>
    set((state) => ({
      sidebarOpen: typeof open === 'boolean' ? open : !state.sidebarOpen,
    })),

  openModal: (type, data = null) =>
    set({
      modal: {
        isOpen: true,
        type,
        data,
      },
    }),

  closeModal: () =>
    set({
      modal: {
        isOpen: false,
        type: null,
        data: null,
      },
    }),

  setTheme: (theme) => set({ theme }),

  addToast: (toast) => {
    const id = Math.random().toString(36).substring(2, 9);
    set((state) => ({
      toasts: [...state.toasts, { ...toast, id }],
    }));

    if (toast.duration !== 0) {
      setTimeout(() => {
        set((state) => ({
          toasts: state.toasts.filter((t) => t.id !== id),
        }));
      }, toast.duration || 5000);
    }
  },

  removeToast: (id) =>
    set((state) => ({
      toasts: state.toasts.filter((t) => t.id !== id),
    })),
}));

export default useUIStore;
