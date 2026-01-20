import { cva, type VariantProps } from 'class-variance-authority';
import { AnimatePresence, motion } from 'framer-motion';
import React from 'react';

import { useThemeStore } from '../../../store/useThemeStore';
import { cn } from '../../../utils/cn';

export const inputVariants = cva(
  'flex w-full rounded-md border bg-surface-primary px-3 py-2 text-sm ring-offset-surface-primary file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-text-tertiary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200',
  {
    variants: {
      variant: {
        default: 'border-border-primary focus-visible:ring-brand-primary',
        error: 'border-error focus-visible:ring-error',
        success: 'border-success focus-visible:ring-success',
      },
      inputSize: {
        default: 'h-10',
        sm: 'h-8 px-2 text-xs',
        lg: 'h-12 px-4 text-base',
      },
    },
    defaultVariants: {
      variant: 'default',
      inputSize: 'default',
    },
  }
);

export interface InputProps
  extends
    Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'>,
    VariantProps<typeof inputVariants> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  labelVariant?: 'default' | 'floating';
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      variant,
      inputSize,
      label,
      id,
      error,
      helperText,
      leftIcon,
      rightIcon,
      type = 'text',
      labelVariant = 'default',
      ...props
    },
    ref
  ) => {
    const generatedId = React.useId();
    const inputId = id || generatedId;
    const [isFocused, setIsFocused] = React.useState(false);
    const [hasValue, setHasValue] = React.useState(
      !!props.value || !!props.defaultValue || false
    );
    const theme = useThemeStore((state) => state.theme);

    // Sync hasValue when props.value changes externally
    if (props.value !== undefined && !!props.value !== hasValue) {
      setHasValue(!!props.value);
    }

    const isFloating = labelVariant === 'floating';
    const currentVariant = error ? 'error' : variant;

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
      setIsFocused(false);
      setHasValue(!!e.target.value);
      props.onBlur?.(e);
    };

    const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
      setIsFocused(true);
      props.onFocus?.(e);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setHasValue(!!e.target.value);
      props.onChange?.(e);
    };

    return (
      <div className="w-full space-y-1.5">
        <div className="relative">
          {label && !isFloating && (
            <label
              htmlFor={inputId}
              className="text-sm font-medium text-text-secondary leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 mb-1.5 block"
            >
              {label}
            </label>
          )}

          <div className="relative flex items-center">
            {leftIcon && (
              <div className="absolute left-3 text-text-tertiary">
                {leftIcon}
              </div>
            )}

            <input
              id={inputId}
              type={type}
              className={cn(
                inputVariants({
                  variant: currentVariant,
                  inputSize,
                  className,
                }),
                leftIcon && 'pl-10',
                rightIcon && 'pr-10',
                isFloating && 'placeholder:text-transparent'
              )}
              ref={ref}
              onFocus={handleFocus}
              onBlur={handleBlur}
              onChange={handleChange}
              {...props}
            />

            {isFloating && label && (
              <motion.label
                htmlFor={inputId}
                initial={false}
                animate={{
                  top: isFocused || hasValue ? '0px' : '50%',
                  scale: isFocused || hasValue ? 0.85 : 1,
                  y: '-50%',
                  x:
                    isFocused || hasValue ? '12px' : leftIcon ? '36px' : '12px',
                  color: error
                    ? '#ef4444' // --color-error
                    : isFocused
                      ? '#2563eb' // --color-brand-primary
                      : theme === 'dark'
                        ? '#a3a3a3' // --color-text-tertiary (dark)
                        : '#737373', // --color-text-tertiary (light)
                  backgroundColor:
                    theme === 'dark'
                      ? '#0a0a0a' // --color-surface-primary (dark)
                      : '#ffffff', // --color-surface-primary (light)
                  paddingLeft: '4px',
                  paddingRight: '4px',
                }}
                className="absolute left-0 pointer-events-none transition-colors"
                style={{ originX: 0 }}
              >
                {label}
              </motion.label>
            )}

            {rightIcon && (
              <div className="absolute right-3 text-text-tertiary">
                {rightIcon}
              </div>
            )}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {error ? (
            <motion.p
              key="error"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="text-xs font-medium text-error"
            >
              {error}
            </motion.p>
          ) : helperText ? (
            <motion.p
              key="helper"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="text-xs text-text-tertiary"
            >
              {helperText}
            </motion.p>
          ) : null}
        </AnimatePresence>
      </div>
    );
  }
);

Input.displayName = 'Input';

export { Input };
