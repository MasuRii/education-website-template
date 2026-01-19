import { cva, type VariantProps } from 'class-variance-authority';
import {
  AnimatePresence,
  HTMLMotionProps,
  motion,
  useReducedMotion,
} from 'framer-motion';
import React from 'react';

import { cn } from '../../../utils/cn';
import Spinner from '../Spinner';

export const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-md font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary: 'bg-brand-primary text-text-inverse hover:bg-brand-primary-dark shadow-sm',
        secondary:
          'bg-brand-secondary text-text-inverse hover:bg-brand-secondary-dark shadow-sm',
        outline:
          'border border-border-primary bg-surface-primary hover:bg-surface-secondary text-text-primary',
        ghost: 'bg-transparent hover:bg-surface-tertiary text-text-secondary',
        danger: 'bg-error text-text-inverse hover:bg-error-dark shadow-sm',
        success: 'bg-success text-text-inverse hover:bg-success-dark shadow-sm',
      },
      size: {
        xs: 'h-7 px-2 text-[10px]',
        sm: 'h-8 px-3 text-xs',
        md: 'h-10 px-4 py-2',
        lg: 'h-12 px-8 text-lg',
        xl: 'h-14 px-10 text-xl',
        icon: 'h-10 w-10 p-2',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
);

export interface ButtonProps
  extends
    Omit<HTMLMotionProps<'button'>, 'variant' | 'children'>,
    VariantProps<typeof buttonVariants> {
  children?: React.ReactNode;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      isLoading,
      leftIcon,
      rightIcon,
      children,
      ...props
    },
    ref
  ) => {
    const shouldReduceMotion = useReducedMotion();

    return (
      <motion.button
        whileHover={shouldReduceMotion ? {} : { scale: 1.05 }}
        whileTap={shouldReduceMotion ? {} : { scale: 0.95 }}
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        disabled={isLoading || props.disabled}
        {...props}
      >
        <AnimatePresence mode="wait">
          {isLoading && (
            <Spinner
              key="spinner"
              size="sm"
              variant="current"
              className="mr-2"
            />
          )}
        </AnimatePresence>
        {!isLoading && leftIcon && <span className="mr-2">{leftIcon}</span>}
        {children}
        {!isLoading && rightIcon && <span className="ml-2">{rightIcon}</span>}
      </motion.button>
    );
  }
);

Button.displayName = 'Button';

export { Button };
