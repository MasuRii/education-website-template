import { cva, type VariantProps } from 'class-variance-authority';
import { motion } from 'framer-motion';
import React from 'react';

import { cn } from '../../../utils/cn';

const circularProgressVariants = cva(
  'relative inline-flex items-center justify-center',
  {
    variants: {
      size: {
        xs: 'h-6 w-6',
        sm: 'h-8 w-8',
        md: 'h-12 w-12',
        lg: 'h-16 w-16',
        xl: 'h-24 w-24',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  }
);

const circleVariants = cva(
  'fill-none transition-all duration-500 ease-in-out',
  {
    variants: {
      variant: {
        primary: 'stroke-brand-primary',
        secondary: 'stroke-brand-secondary',
        success: 'stroke-success',
        warning: 'stroke-warning',
        danger: 'stroke-error',
      },
    },
    defaultVariants: {
      variant: 'primary',
    },
  }
);

export interface CircularProgressProps
  extends
    React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof circularProgressVariants> {
  value?: number;
  max?: number;
  variant?: VariantProps<typeof circleVariants>['variant'];
  strokeWidth?: number;
  showValue?: boolean;
  label?: string;
}

const CircularProgress = React.forwardRef<
  HTMLDivElement,
  CircularProgressProps
>(
  (
    {
      className,
      value = 0,
      max = 100,
      size = 'md',
      variant,
      strokeWidth: customStrokeWidth,
      showValue,
      label,
      ...props
    },
    ref
  ) => {
    const percentage = Math.min(Math.max(0, value), max) / (max / 100);

    // Size mapping to pixel values for SVG calculations
    const sizeMap = {
      xs: 24,
      sm: 32,
      md: 48,
      lg: 64,
      xl: 96,
    };

    const pixelSize = sizeMap[size || 'md'];
    const strokeWidth = customStrokeWidth || pixelSize / 10;
    const center = pixelSize / 2;
    const radius = (pixelSize - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (percentage / 100) * circumference;

    return (
      <div
        ref={ref}
        className={cn(circularProgressVariants({ size, className }))}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={value}
        aria-label={label}
        {...props}
      >
        <svg
          width={pixelSize}
          height={pixelSize}
          viewBox={`0 0 ${pixelSize} ${pixelSize}`}
          className="-rotate-90"
        >
          {/* Background Circle */}
          <circle
            cx={center}
            cy={center}
            r={radius}
            strokeWidth={strokeWidth}
            className="fill-none stroke-neutral-100"
          />
          {/* Progress Circle */}
          <motion.circle
            cx={center}
            cy={center}
            r={radius}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            strokeLinecap="round"
            className={cn(circleVariants({ variant }))}
          />
        </svg>
        {showValue && (
          <span className="absolute text-[10px] font-semibold text-text-secondary sm:text-xs">
            {Math.round(percentage)}%
          </span>
        )}
      </div>
    );
  }
);

CircularProgress.displayName = 'CircularProgress';

export { CircularProgress };
