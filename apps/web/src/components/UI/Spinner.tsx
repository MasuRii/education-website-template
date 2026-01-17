import { Loader2 } from 'lucide-react';
import React from 'react';

import { cn } from '../../utils/cn';

export interface SpinnerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'primary' | 'secondary' | 'white';
}

const sizeClasses = {
  sm: 'w-4 h-4',
  md: 'w-6 h-6',
  lg: 'w-8 h-8',
  xl: 'w-12 h-12',
};

const variantClasses = {
  primary: 'text-primary-600',
  secondary: 'text-secondary-600',
  white: 'text-white',
};

/**
 * A reusable loading spinner component using Lucide icons and Tailwind animations.
 */
const Spinner = ({
  size = 'md',
  variant = 'primary',
  className,
  ...props
}: SpinnerProps) => {
  return (
    <div
      role="status"
      className={cn('flex items-center justify-center', className)}
      {...props}
    >
      <Loader2
        className={cn('animate-spin', sizeClasses[size], variantClasses[variant])}
      />
      <span className="sr-only">Loading...</span>
    </div>
  );
};

export default Spinner;
