import { cva, type VariantProps } from 'class-variance-authority';
import { HTMLMotionProps, motion } from 'framer-motion';
import React from 'react';

import { cn } from '../../../utils/cn';

const spinnerVariants = cva('animate-spin', {
  variants: {
    variant: {
      primary: 'text-brand-500',
      secondary: 'text-secondary-500',
      success: 'text-success',
      warning: 'text-warning',
      danger: 'text-error',
      white: 'text-white',
      neutral: 'text-neutral-500',
      current: 'text-current',
    },
    size: {
      xs: 'h-3 w-3',
      sm: 'h-4 w-4',
      md: 'h-6 w-6',
      lg: 'h-8 w-8',
      xl: 'h-12 w-12',
    },
  },
  defaultVariants: {
    variant: 'primary',
    size: 'md',
  },
});

export interface SpinnerProps
  extends
    Omit<HTMLMotionProps<'div'>, 'variant'>,
    VariantProps<typeof spinnerVariants> {
  label?: string;
  labelClassName?: string;
}

export const Spinner = React.forwardRef<HTMLDivElement, SpinnerProps>(
  ({ className, variant, size, label, labelClassName, ...props }, ref) => {
    return (
      <motion.div
        ref={ref}
        role="status"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className={cn(
          'inline-flex flex-col items-center justify-center gap-2',
          className
        )}
        {...props}
      >
        <svg
          className={cn(spinnerVariants({ variant, size }))}
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
        <span
          className={cn(
            !label && 'sr-only',
            label && 'text-sm font-medium text-text-secondary',
            labelClassName
          )}
        >
          {label || 'Loading...'}
        </span>
      </motion.div>
    );
  }
);

Spinner.displayName = 'Spinner';

export default Spinner;
