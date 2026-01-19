import { cva, type VariantProps } from 'class-variance-authority';
import { AnimatePresence, HTMLMotionProps, motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Info, X, XCircle } from 'lucide-react';
import React from 'react';

import { cn } from '../../../utils/cn';

export const alertVariants = cva(
  'relative w-full rounded-lg border p-4 flex gap-3 overflow-hidden',
  {
    variants: {
      variant: {
        info: 'bg-info-light text-info-dark border-info-dark/20',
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

export interface AlertProps
  extends
    Omit<HTMLMotionProps<'div'>, 'variant' | 'children'>,
    VariantProps<typeof alertVariants> {
  title?: string;
  onClose?: () => void;
  /**
   * Internal state to handle exit animations.
   * If provided, the alert will control its own visibility.
   * If not provided, it depends on parent mount/unmount.
   */
  isVisible?: boolean;
  children: React.ReactNode;
}

export const Alert: React.FC<AlertProps> = ({
  variant = 'info',
  title,
  children,
  onClose,
  className,
  isVisible = true,
  ...props
}) => {
  const Icon = iconMap[variant || 'info'];

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="alert-box"
          initial={{ opacity: 0, y: -10, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
          className={cn(alertVariants({ variant }), className)}
          role="alert"
          {...props}
        >
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{
              delay: 0.1,
              type: 'spring',
              stiffness: 300,
              damping: 20,
            }}
            className="flex-shrink-0"
          >
            <Icon className="h-5 w-5 opacity-90" />
          </motion.div>
          <div className="flex-1">
            {title && (
              <h5 className="mb-1 font-semibold leading-none tracking-tight">
                {title}
              </h5>
            )}
            <div className="text-sm opacity-90">{children}</div>
          </div>
          {onClose && (
            <button
              onClick={onClose}
              className="flex-shrink-0 inline-flex items-center justify-center h-5 w-5 rounded-md hover:bg-black/5 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-transparent focus:ring-current transition-colors"
              aria-label="Close alert"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
