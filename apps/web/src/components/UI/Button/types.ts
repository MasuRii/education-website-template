import { type VariantProps } from 'class-variance-authority';
import { HTMLMotionProps } from 'framer-motion';
import React from 'react';

import { buttonVariants } from './Button';

export interface ButtonProps
  extends
    Omit<HTMLMotionProps<'button'>, 'variant' | 'children'>,
    VariantProps<typeof buttonVariants> {
  children?: React.ReactNode;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export type ButtonVariant = VariantProps<typeof buttonVariants>['variant'];
export type ButtonSize = VariantProps<typeof buttonVariants>['size'];
