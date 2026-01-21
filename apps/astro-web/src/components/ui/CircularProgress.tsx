import { cva, type VariantProps } from 'class-variance-authority';
import React from 'react';

import { cn } from '../../utils/cn';

const circularVariants = cva('relative inline-flex items-center justify-center', {
  variants: {
    size: {
      sm: 'h-12 w-12',
      md: 'h-20 w-20',
      lg: 'h-32 w-32',
      xl: 'h-48 w-48',
    },
  },
  defaultVariants: {
    size: 'md',
  },
});

const progressColorVariants = cva('transition-all duration-500 ease-out', {
  variants: {
    variant: {
      primary: 'stroke-brand-primary',
      secondary: 'stroke-brand-secondary',
      success: 'stroke-success',
      warning: 'stroke-warning',
      danger: 'stroke-error',
      complete: 'stroke-status-complete',
      'in-progress': 'stroke-status-in-progress',
      locked: 'stroke-status-locked',
    },
  },
  defaultVariants: {
    variant: 'primary',
  },
});

export interface CircularProgressProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof circularVariants> {
  value?: number;
  max?: number;
  strokeWidth?: number;
  variant?: VariantProps<typeof progressColorVariants>['variant'];
  showValue?: boolean;
  label?: string;
  children?: React.ReactNode;
}

export const CircularProgress: React.FC<CircularProgressProps> = ({
  className,
  value = 0,
  max = 100,
  size = 'md',
  strokeWidth = 8,
  variant = 'primary',
  showValue = false,
  label,
  children,
  ...props
}) => {
  const percentage = Math.min(Math.max(0, value), max) / (max / 100);
  const radius = 50 - strokeWidth / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className={cn(circularVariants({ size }), className)} {...props}>
      <svg className="h-full w-full -rotate-90 transform" viewBox="0 0 100 100">
        {/* Background Circle */}
        <circle
          className="stroke-neutral-100 dark:stroke-neutral-800"
          strokeWidth={strokeWidth}
          fill="transparent"
          r={radius}
          cx="50"
          cy="50"
        />
        {/* Progress Circle */}
        <circle
          className={cn(progressColorVariants({ variant }))}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          style={{ strokeDashoffset: offset }}
          strokeLinecap="round"
          fill="transparent"
          r={radius}
          cx="50"
          cy="50"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        {children ? (
          children
        ) : (
          <>
            {showValue && (
              <span className={cn(
                'font-bold text-text-primary',
                size === 'sm' ? 'text-xs' : size === 'md' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-4xl'
              )}>
                {Math.round(percentage)}%
              </span>
            )}
            {label && (
              <span className={cn(
                'text-text-secondary',
                size === 'sm' ? 'text-[8px]' : size === 'md' ? 'text-[10px]' : 'text-sm'
              )}>
                {label}
              </span>
            )}
          </>
        )}
      </div>
    </div>
  );
};
