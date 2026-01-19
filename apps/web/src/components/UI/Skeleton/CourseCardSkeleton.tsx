import React from 'react';

import { cn } from '../../../utils/cn';
import { Skeleton } from './Skeleton';

export interface CourseCardSkeletonProps {
  className?: string;
  horizontal?: boolean;
}

/**
 * A specific skeleton for the CourseCard component.
 */
export const CourseCardSkeleton: React.FC<CourseCardSkeletonProps> = ({
  className,
  horizontal = false,
}) => {
  if (horizontal) {
    return (
      <div
        className={cn(
          'flex overflow-hidden rounded-xl border bg-white shadow-sm dark:bg-neutral-900 h-48',
          className
        )}
      >
        <Skeleton
          className="w-1/3 min-w-[200px] shrink-0 h-full"
          animation="wave"
        />
        <div className="flex flex-col flex-1 p-4 space-y-3">
          <div className="flex justify-between items-center">
            <Skeleton className="h-3 w-16" animation="wave" />
            <Skeleton className="h-5 w-16" animation="wave" />
          </div>
          <Skeleton className="h-6 w-3/4" animation="wave" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" animation="wave" />
            <Skeleton className="h-4 w-5/6" animation="wave" />
          </div>
          <div className="flex items-center space-x-4 pt-2">
            <Skeleton className="h-4 w-20" animation="wave" />
            <Skeleton className="h-4 w-20" animation="wave" />
            <Skeleton className="h-4 w-20" animation="wave" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        'flex flex-col overflow-hidden rounded-xl border bg-white shadow-sm dark:bg-neutral-900 h-full',
        className
      )}
    >
      <Skeleton className="aspect-video w-full" animation="wave" />
      <div className="p-4 flex-1 space-y-4">
        <div className="space-y-2">
          <Skeleton className="h-3 w-12" animation="wave" />
          <Skeleton className="h-6 w-full" animation="wave" />
          <Skeleton className="h-6 w-2/3" animation="wave" />
        </div>
        <div className="flex items-center space-x-2">
          <Skeleton className="h-4 w-24" animation="wave" />
          <Skeleton className="h-4 w-12" animation="wave" />
        </div>
        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center space-x-3">
            <Skeleton className="h-4 w-16" animation="wave" />
            <Skeleton className="h-4 w-12" animation="wave" />
          </div>
          <Skeleton className="h-6 w-16" animation="wave" />
        </div>
      </div>
    </div>
  );
};
