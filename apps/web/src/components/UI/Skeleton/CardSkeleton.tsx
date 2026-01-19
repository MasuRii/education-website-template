import React from 'react';

import { cn } from '../../../utils/cn';
import { Skeleton } from './Skeleton';

export interface CardSkeletonProps {
  className?: string;
}

/**
 * A pre-built skeleton for card-like structures.
 */
export const CardSkeleton: React.FC<CardSkeletonProps> = ({ className }) => {
  return (
    <div
      className={cn(
        'overflow-hidden rounded-xl border bg-white p-4 shadow-sm dark:bg-neutral-900',
        className
      )}
    >
      <Skeleton
        className="mb-4 aspect-video w-full rounded-lg"
        animation="wave"
      />
      <div className="space-y-3">
        <Skeleton className="h-6 w-3/4" animation="wave" />
        <div className="space-y-2">
          <Skeleton className="h-4 w-full" animation="wave" />
          <Skeleton className="h-4 w-5/6" animation="wave" />
        </div>
        <div className="flex items-center space-x-3 pt-2">
          <Skeleton variant="circle" className="h-10 w-10" animation="wave" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-1/3" animation="wave" />
            <Skeleton className="h-3 w-1/4" animation="wave" />
          </div>
        </div>
      </div>
    </div>
  );
};
