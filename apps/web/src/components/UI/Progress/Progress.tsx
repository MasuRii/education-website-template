import { cva, type VariantProps } from 'class-variance-authority';
import { motion } from 'framer-motion';
import React from 'react';

import { cn } from '../../../utils/cn';

const progressVariants = cva(
  'relative w-full overflow-hidden rounded-full bg-neutral-100',
  {
    variants: {
      size: {
        sm: 'h-1',
        md: 'h-2',
        lg: 'h-4',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  }
);

const indicatorVariants = cva('h-full w-full flex-1 transition-all', {
  variants: {
    variant: {
      primary: 'bg-brand-primary',
      secondary: 'bg-brand-secondary',
      success: 'bg-success',
      warning: 'bg-warning',
      danger: 'bg-error',
    },
    striped: {
      true: 'bg-[linear-gradient(45deg,rgba(255,255,255,0.15)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.15)_50%,rgba(255,255,255,0.15)_75%,transparent_75%,transparent)] bg-[length:1rem_1rem]',
      false: '',
    },
    animated: {
      true: 'animate-progress-stripe',
      false: '',
    },
  },
  defaultVariants: {
    variant: 'primary',
    striped: false,
    animated: false,
  },
});

export interface ProgressProps
  extends
    React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof progressVariants> {
  value?: number;
  max?: number;
  variant?: VariantProps<typeof indicatorVariants>['variant'];
  striped?: boolean;
  animated?: boolean;
  showValue?: boolean;
  label?: string;
}

const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(
  (
    {
      className,
      value = 0,
      max = 100,
      size,
      variant,
      striped,
      animated,
      showValue,
      label,
      ...props
    },
    ref
  ) => {
    const percentage = Math.min(Math.max(0, value), max) / (max / 100);

    return (
      <div className="w-full space-y-1">
        {(label || showValue) && (
          <div className="flex justify-between text-sm font-medium text-text-secondary">
            {label && <span>{label}</span>}
            {showValue && <span>{Math.round(percentage)}%</span>}
          </div>
        )}
        <div
          ref={ref}
          className={cn(progressVariants({ size, className }))}
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={max}
          aria-valuenow={value}
          {...props}
        >
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className={cn(
              indicatorVariants({
                variant,
                striped,
                animated: animated && striped,
              })
            )}
          />
        </div>
      </div>
    );
  }
);

Progress.displayName = 'Progress';

export { Progress };
