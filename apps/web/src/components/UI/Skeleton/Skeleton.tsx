import { cva, type VariantProps } from 'class-variance-authority';
import React from 'react';

import { Shimmer } from '../../../animations/Shimmer';
import { cn } from '../../../utils/cn';

const skeletonVariants = cva(
  'relative overflow-hidden bg-neutral-200 dark:bg-neutral-800',
  {
    variants: {
      variant: {
        default: 'rounded-md',
        circle: 'rounded-full',
        text: 'rounded-sm h-[1em]',
      },
      animation: {
        pulse: 'animate-pulse',
        wave: '',
        none: '',
      },
    },
    defaultVariants: {
      variant: 'default',
      animation: 'pulse',
    },
  }
);

export interface SkeletonProps
  extends
    React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof skeletonVariants> {}

/**
 * A placeholder component to show while content is loading.
 */
const Skeleton = React.forwardRef<HTMLDivElement, SkeletonProps>(
  ({ className, variant, animation, ...props }, ref) => {
    const isWave = animation === 'wave';

    return (
      <div
        ref={ref}
        className={cn(
          skeletonVariants({
            variant,
            animation: isWave ? 'none' : animation,
            className,
          })
        )}
        {...props}
      >
        {isWave && <Shimmer />}
      </div>
    );
  }
);

Skeleton.displayName = 'Skeleton';

export { Skeleton, skeletonVariants };
