import { atom } from 'nanostores';

export interface Toast {
  id: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  duration?: number;
}

export const toastStack = atom<Toast[]>([]);

export const addToast = (toast: Omit<Toast, 'id'>) => {
  const id = Math.random().toString(36).substring(2, 9);
  const newToast = { ...toast, id } as Toast;
  
  toastStack.set([...toastStack.get(), newToast]);

  if (toast.duration !== 0) {
    setTimeout(() => {
      removeToast(id);
    }, toast.duration || 5000);
  }
};

export const removeToast = (id: string) => {
  toastStack.set(toastStack.get().filter((t) => t.id !== id));
};
