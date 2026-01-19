import { cva, type VariantProps } from 'class-variance-authority';
import { HTMLMotionProps, motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Info, X, XCircle } from 'lucide-react';
import React from 'react';

import { cn } from '../../../utils/cn';

export const toastVariants = cva(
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

export interface ToastProps
  extends
    Omit<HTMLMotionProps<'div'>, 'variant' | 'children'>,
    VariantProps<typeof toastVariants> {
  message: string;
  onClose?: () => void;
  action?: {
    label: string;
    onClick: () => void;
  };
}

export const Toast: React.FC<ToastProps> = ({
  variant = 'info',
  message,
  onClose,
  action,
  className,
  ...props
}) => {
  const Icon = iconMap[variant || 'info'];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 50, scale: 0.3 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.5, transition: { duration: 0.2 } }}
      className={cn(toastVariants({ variant }), className)}
      role="status"
      aria-live="polite"
      {...props}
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

      <div className="flex items-center gap-2 shrink-0">
        {action && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              action.onClick();
            }}
            className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-current bg-transparent hover:bg-current/10 h-8 px-3"
          >
            {action.label}
          </button>
        )}

        {onClose && (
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
        )}
      </div>
    </motion.div>
  );
};
