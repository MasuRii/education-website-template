import React from 'react';

import { cn } from '../../utils/cn';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'glass' | 'elevated' | 'outlined';
  hover?: boolean;
}

export const Card: React.FC<CardProps> = ({ 
  children, 
  variant = 'default', 
  hover = false,
  className,
  ...props 
}) => {
  const variants = {
    default: 'bg-surface-primary border-border-primary text-text-primary shadow-sm',
    glass: 'bg-surface-primary/70 backdrop-blur-md border-surface-primary/20 text-text-primary shadow-md',
    elevated: 'bg-surface-primary border-transparent text-text-primary shadow-lg',
    outlined: 'bg-transparent border-border-secondary text-text-primary shadow-none',
  };

  return (
    <div
      className={cn(
        'rounded-xl border transition-all duration-300 overflow-hidden',
        variants[variant],
        hover && 'hover:shadow-xl hover:-translate-y-1 transition-transform',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export const CardContent: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ children, className, ...props }) => (
  <div className={cn('p-5', className)} {...props}>{children}</div>
);

export const CardHeader: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ children, className, ...props }) => (
  <div className={cn('p-5 pb-3 flex flex-col space-y-1.5', className)} {...props}>{children}</div>
);

export const CardTitle: React.FC<React.HTMLAttributes<HTMLHeadingElement>> = ({ children, className, ...props }) => (
  <h3 className={cn('text-lg font-bold leading-none tracking-tight', className)} {...props}>{children}</h3>
);

export const CardDescription: React.FC<React.HTMLAttributes<HTMLParagraphElement>> = ({ children, className, ...props }) => (
  <p className={cn('text-sm text-text-secondary', className)} {...props}>{children}</p>
);

export const CardFooter: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ children, className, ...props }) => (

  <div className={cn('px-5 pb-5 pt-0 flex justify-between items-center', className)} {...props}>{children}</div>
);
