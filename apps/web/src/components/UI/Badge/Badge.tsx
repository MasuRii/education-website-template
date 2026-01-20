import { cva, type VariantProps } from 'class-variance-authority';
import { type HTMLMotionProps, motion } from 'framer-motion';
import React from 'react';

import { cn } from '../../../utils/cn';

export const badgeVariants = cva(
  'inline-flex items-center font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2',
  {
    variants: {
      variant: {
        default: 'bg-surface-tertiary text-text-primary',
        primary: 'bg-brand-primary-subtle text-brand-primary-dark',
        secondary: 'bg-brand-secondary-subtle text-brand-secondary-dark',
        success: 'bg-success-light text-success-dark',
        warning: 'bg-warning-light text-warning-dark',
        error: 'bg-error-light text-error-dark',
        danger: 'bg-error-light text-error-dark',
        outline: 'border border-border-primary text-text-secondary bg-transparent',
      },
      size: {
        sm: 'px-2 py-0.5 text-[10px]',
        md: 'px-2.5 py-0.5 text-xs',
        lg: 'px-3 py-1 text-sm',
      },
      pill: {
        true: 'rounded-full',
        false: 'rounded-md',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
      pill: true,
    },
  }
);

export interface BadgeProps
  extends
    Omit<HTMLMotionProps<'div'>, 'variant' | 'children'>,
    VariantProps<typeof badgeVariants> {
  children?: React.ReactNode;
  showDot?: boolean;
}

const Badge: React.FC<BadgeProps> = ({
  className,
  variant,
  size,
  pill,
  showDot,
  children,
  ...props
}) => {
  const dotColors: Record<string, string> = {
    default: 'bg-neutral-400',
    primary: 'bg-brand-500',
    secondary: 'bg-secondary-500',
    success: 'bg-success',
    warning: 'bg-warning',
    error: 'bg-error',
    danger: 'bg-error',
    outline: 'bg-neutral-400',
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className={cn(badgeVariants({ variant, size, pill, className }))}
      {...props}
    >
      {showDot && (
        <span
          className={cn(
            'mr-1.5 h-1.5 w-1.5 rounded-full',
            dotColors[variant || 'default']
          )}
        />
      )}
      {children}
    </motion.div>
  );
};

Badge.displayName = 'Badge';

export { Badge };
export type BadgeVariant = VariantProps<typeof badgeVariants>['variant'];
export type BadgeSize = VariantProps<typeof badgeVariants>['size'];
