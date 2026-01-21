import React from 'react';

import { cn } from '../../utils/cn';

interface AvatarProps {
  src?: string;
  alt?: string;
  fallback?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export const Avatar: React.FC<AvatarProps> = ({ 
  src, 
  alt = '', 
  fallback, 
  size = 'md',
  className 
}) => {
  const sizes = {
    xs: 'h-6 w-6 text-[10px]',
    sm: 'h-8 w-8 text-xs',
    md: 'h-10 w-10 text-sm',
    lg: 'h-12 w-12 text-base',
    xl: 'h-16 w-16 text-lg',
  };

  const [hasError, setHasError] = React.useState(false);

  return (
    <div 
      role="img"
      aria-label={alt || 'Avatar'}
      className={cn(
        'relative flex shrink-0 overflow-hidden rounded-full bg-surface-secondary border border-border-subtle',
        sizes[size],
        className
      )}
    >
      {src && !hasError ? (
        <img
          src={src}
          alt={alt}
          className="aspect-square h-full w-full object-cover"
          onError={() => setHasError(true)}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center font-bold text-text-tertiary uppercase">
          {fallback || alt?.substring(0, 2) || '??'}
        </div>
      )}
    </div>
  );
};
