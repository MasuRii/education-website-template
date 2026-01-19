import { cva, type VariantProps } from 'class-variance-authority';
import React, { useState } from 'react';

import { cn } from '../../../utils/cn';

const avatarVariants = cva(
  'relative inline-flex shrink-0 items-center justify-center overflow-hidden bg-neutral-100 font-medium text-neutral-600',
  {
    variants: {
      variant: {
        circle: 'rounded-full',
        rounded: 'rounded-lg',
      },
      size: {
        xs: 'h-6 w-6 text-[10px]',
        sm: 'h-8 w-8 text-xs',
        md: 'h-10 w-10 text-sm',
        lg: 'h-12 w-12 text-base',
        xl: 'h-16 w-16 text-xl',
        '2xl': 'h-20 w-20 text-2xl',
      },
      bordered: {
        true: 'ring-2 ring-white',
        false: '',
      },
    },
    defaultVariants: {
      variant: 'circle',
      size: 'md',
      bordered: false,
    },
  }
);

const statusVariants = cva(
  'absolute bottom-0 right-0 block rounded-full ring-2 ring-white',
  {
    variants: {
      status: {
        online: 'bg-success',
        offline: 'bg-neutral-400',
        away: 'bg-warning',
        busy: 'bg-error',
      },
      size: {
        xs: 'h-1.5 w-1.5',
        sm: 'h-2 w-2',
        md: 'h-2.5 w-2.5',
        lg: 'h-3 w-3',
        xl: 'h-4 w-4',
        '2xl': 'h-5 w-5',
      },
    },
    defaultVariants: {
      status: 'online',
      size: 'md',
    },
  }
);

export interface AvatarProps
  extends
    React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof avatarVariants> {
  src?: string;
  alt?: string;
  initials?: string;
  status?: VariantProps<typeof statusVariants>['status'];
}

const Avatar = React.forwardRef<HTMLDivElement, AvatarProps>(
  (
    {
      className,
      variant,
      size,
      bordered,
      src,
      alt,
      initials,
      status,
      ...props
    },
    ref
  ) => {
    const [hasError, setHasError] = useState(false);

    return (
      <div className="relative inline-block">
        <div
          ref={ref}
          className={cn(avatarVariants({ variant, size, bordered, className }))}
          {...props}
        >
          {src && !hasError ? (
            <img
              src={src}
              alt={alt}
              className="h-full w-full object-cover"
              onError={() => setHasError(true)}
            />
          ) : (
            <span>{initials?.toUpperCase().substring(0, 2)}</span>
          )}
        </div>
        {status && (
          <span
            className={cn(statusVariants({ status, size }))}
            aria-label={`Status: ${status}`}
          />
        )}
      </div>
    );
  }
);

Avatar.displayName = 'Avatar';

export interface AvatarGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  max?: number;
  size?: VariantProps<typeof avatarVariants>['size'];
}

const AvatarGroup = React.forwardRef<HTMLDivElement, AvatarGroupProps>(
  ({ children, className, max = 4, size = 'md', ...props }, ref) => {
    const childrenArray = React.Children.toArray(children);
    const visibleChildren = childrenArray.slice(0, max);
    const remainingCount = childrenArray.length - max;

    return (
      <div ref={ref} className={cn('flex -space-x-3', className)} {...props}>
        {visibleChildren.map((child, index) => {
          if (React.isValidElement(child)) {
            return React.cloneElement(
              child as React.ReactElement<AvatarProps>,
              {
                size,
                bordered: true,
                key: index,
              }
            );
          }
          return child;
        })}
        {remainingCount > 0 && (
          <div
            className={cn(
              avatarVariants({ size, bordered: true }),
              'bg-neutral-200 text-neutral-600'
            )}
          >
            +{remainingCount}
          </div>
        )}
      </div>
    );
  }
);

AvatarGroup.displayName = 'AvatarGroup';

export { Avatar, AvatarGroup, avatarVariants };
