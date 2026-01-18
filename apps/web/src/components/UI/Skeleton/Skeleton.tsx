import { cva, type VariantProps } from 'class-variance-authority';
import { motion } from 'framer-motion';
import React from 'react';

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
  extends React.HTMLAttributes<HTMLDivElement>,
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
        className={cn(skeletonVariants({ variant, animation: isWave ? 'none' : animation, className }))}
        {...props}
      >
        {isWave && (
          <motion.div
            className="absolute inset-0 z-10"
            style={{
              background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent)',
            }}
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{
              repeat: Infinity,
              duration: 1.5,
              ease: 'linear',
            }}
          />
        )}
      </div>
    );
  }
);

Skeleton.displayName = 'Skeleton';

export { Skeleton, skeletonVariants };
