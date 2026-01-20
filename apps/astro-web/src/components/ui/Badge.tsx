import React from 'react';

import { cn } from '../../utils/cn';

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
}

export const Badge: React.FC<BadgeProps> = ({ 
  children, 
  variant = 'primary', 
  className,
  ...props 
}) => {
  const variants = {
    primary: 'bg-brand-primary text-white border-transparent',
    secondary: 'bg-surface-secondary text-text-primary border-transparent',
    outline: 'bg-transparent text-text-secondary border-border-primary',
    ghost: 'bg-transparent text-text-tertiary border-transparent',
  };

  return (
    <div
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-2',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
