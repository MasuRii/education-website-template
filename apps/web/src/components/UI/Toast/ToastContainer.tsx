import { AnimatePresence } from 'framer-motion';
import React from 'react';

import { cn } from '../../../utils/cn';
import { Toast } from './Toast';

export type ToastPosition =
  | 'top-right'
  | 'top-left'
  | 'bottom-right'
  | 'bottom-left';

interface ToastContainerProps {
  toasts: {
    id: string;
    message: string;
    type: 'success' | 'error' | 'warning' | 'info';
    action?: {
      label: string;
      onClick: () => void;
    };
  }[];
  position?: ToastPosition;
  onRemove: (id: string) => void;
}

const positionClasses: Record<ToastPosition, string> = {
  'top-right': 'top-4 right-4 flex-col',
  'top-left': 'top-4 left-4 flex-col',
  'bottom-right': 'bottom-4 right-4 flex-col-reverse',
  'bottom-left': 'bottom-4 left-4 flex-col-reverse',
};

export const ToastContainer: React.FC<ToastContainerProps> = ({
  toasts,
  position = 'top-right',
  onRemove,
}) => {
  return (
    <div
      className={cn(
        'fixed z-[100] flex w-full max-w-[420px] gap-2 pointer-events-none',
        positionClasses[position]
      )}
    >
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => (
          <Toast
            key={toast.id}
            variant={toast.type}
            message={toast.message}
            action={toast.action}
            onClose={() => onRemove(toast.id)}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};
