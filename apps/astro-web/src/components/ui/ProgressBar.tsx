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

const indicatorVariants = cva('h-full w-full flex-1 transition-all duration-500 ease-out', {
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

export interface ProgressBarProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof progressVariants> {
  value?: number;
  max?: number;
  variant?: VariantProps<typeof indicatorVariants>['variant'];
  striped?: boolean;
  animated?: boolean;
  showValue?: boolean;
  label?: string;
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
  ...props
}) => {
  const percentage = Math.min(Math.max(0, value), max) / (max / 100);

  return (
    <div className={cn('w-full space-y-1', className)} {...props}>
      {(label || showValue) && (
        <div className="flex justify-between text-sm font-medium text-text-secondary">
          {label && <span>{label}</span>}
          {showValue && <span>{Math.round(percentage)}%</span>}
        </div>
      )}
      <div
        className={progressVariants({ size })}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={value}
      >
        <div
          className={cn(
            indicatorVariants({
              variant,
              striped,
              animated: animated && striped,
            })
          )}
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
};
