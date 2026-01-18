import { VariantProps } from 'class-variance-authority';
import React from 'react';

import { inputVariants } from './Input';

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'>,
    VariantProps<typeof inputVariants> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  labelVariant?: 'default' | 'floating';
}
