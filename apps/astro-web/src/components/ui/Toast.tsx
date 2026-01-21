import { useStore } from '@nanostores/react';
import { cva } from 'class-variance-authority';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { AlertCircle, CheckCircle2, Info, X, XCircle } from 'lucide-react';
import React from 'react';

import { useAccessibility } from '../../hooks/useAccessibility';
import { removeToast,toastStack } from '../../stores/toastStore';
import { cn } from '../../utils/cn';

const toastVariants = cva(
  'pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-4 shadow-lg transition-all',
  {
    variants: {
      variant: {
        info: 'bg-surface-primary text-text-primary border-border-primary',
        success: 'bg-success-light text-success-dark border-success-dark/20',
        warning: 'bg-warning-light text-warning-dark border-warning-dark/20',
        error: 'bg-error-light text-error-dark border-error-dark/20',
      },
    },
    defaultVariants: {
      variant: 'info',
    },
  }
);

const iconMap = {
  info: Info,
  success: CheckCircle2,
  warning: AlertCircle,
  error: XCircle,
};

export const Toast: React.FC<{
  variant: 'info' | 'success' | 'warning' | 'error';
  message: string;
  onClose: () => void;
}> = ({ variant, message, onClose }) => {
  const Icon = iconMap[variant];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 50, scale: 0.3 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.5, transition: { duration: 0.2 } }}
      className={cn(toastVariants({ variant }))}
      role="status"
      aria-live="polite"
    >
      <div className="flex gap-3 items-start overflow-hidden">
        <Icon
          className={cn(
            'h-5 w-5 mt-0.5 shrink-0',
            variant === 'info' ? 'text-brand-primary' : 'text-current'
          )}
        />
        <div className="grid gap-1 overflow-hidden">
          <div className="text-sm font-semibold opacity-90 truncate">
            {message}
          </div>
        </div>
      </div>

      <button
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        className="rounded-md p-1 text-current/50 transition-opacity hover:text-current focus:outline-none focus:ring-2"
        aria-label="Close"
      >
        <X className="h-4 w-4" />
      </button>
    </motion.div>
  );
};

export const ToastContainer: React.FC = () => {
  const toasts = useStore(toastStack);
  const { isReducedMotion } = useAccessibility();

  return (
    <div className="fixed bottom-4 right-4 z-[100] flex w-full max-w-[420px] flex-col-reverse gap-2 pointer-events-none">
      <MotionConfig reducedMotion={isReducedMotion ? 'always' : 'user'}>
        <AnimatePresence mode="popLayout">
          {toasts.map((toast) => (
            <Toast
              key={toast.id}
              variant={toast.type}
              message={toast.message}
              onClose={() => removeToast(toast.id)}
            />
          ))}
        </AnimatePresence>
      </MotionConfig>
    </div>
  );
};
