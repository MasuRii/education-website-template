import { cva, type VariantProps } from 'class-variance-authority';
import React from 'react';

import { cn } from '../../utils/cn';

const progressVariants = cva(
  'relative w-full overflow-hidden rounded-full bg-neutral-100 dark:bg-neutral-800',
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

const indicatorVariants = cva('h-full transition-all duration-500 ease-out', {
  variants: {
    variant: {
      primary: 'bg-brand-primary',
      secondary: 'bg-brand-secondary',
      success: 'bg-success',
      warning: 'bg-warning',
      danger: 'bg-error',
      complete: 'bg-status-complete',
      'in-progress': 'bg-status-in-progress',
      locked: 'bg-status-locked',
    },
    striped: {
      true: 'bg-[linear-gradient(45deg,rgba(255,255,255,0.15)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.15)_50%,rgba(255,255,255,0.15)_75%,transparent_75%,transparent)] bg-[length:1rem_1rem]',
      false: '',
    },
    animated: {
      true: 'animate-progress-stripe',
      false: '',
    },
    indeterminate: {
      true: 'absolute top-0 bottom-0 left-0 w-full origin-left animate-progress-indeterminate',
      false: 'w-full flex-1',
    },
  },
  defaultVariants: {
    variant: 'primary',
    striped: false,
    animated: false,
    indeterminate: false,
  },
});

export interface ProgressBarProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof progressVariants> {
  value?: number;
  max?: number;
  variant?: VariantProps<typeof indicatorVariants>['variant'];
  striped?: boolean;
  animated?: boolean;
  showValue?: boolean;
  label?: string;
  indeterminate?: boolean;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  className,
  value = 0,
  max = 100,
  size = 'md',
  variant = 'primary',
  striped = false,
  animated = false,
  showValue = false,
  label,
  indeterminate = false,
  ...props
}) => {
  const percentage = indeterminate ? 100 : Math.min(Math.max(0, value), max) / (max / 100);

  return (
    <div className={cn('w-full space-y-1', className)} {...props}>
      {(label || showValue) && (
        <div className="flex justify-between text-sm font-medium text-text-secondary">
          {label && <span>{label}</span>}
          {showValue && !indeterminate && <span>{Math.round(percentage)}%</span>}
        </div>
      )}
      <div
        className={cn(progressVariants({ size }), 'group relative')}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={indeterminate ? undefined : value}
        title={!indeterminate ? `${Math.round(percentage)}%` : undefined}
      >
        <div
          className={cn(
            indicatorVariants({
              variant,
              striped,
              animated: animated && striped,
              indeterminate,
            })
          )}
          style={{ width: indeterminate ? '100%' : `${percentage}%` }}
        ></div>
        {!indeterminate && (
          <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity group-hover:opacity-100">
            <span className="bg-surface-elevated px-1.5 py-0.5 text-[10px] font-bold text-text-primary shadow-sm rounded border border-border-primary">
              {Math.round(percentage)}%
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
