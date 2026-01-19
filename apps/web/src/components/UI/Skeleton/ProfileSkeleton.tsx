import React from 'react';

import { cn } from '../../../utils/cn';
import { Skeleton } from './Skeleton';

export interface ProfileSkeletonProps {
  className?: string;
}

/**
 * A skeleton for the profile page layout.
 */
export const ProfileSkeleton: React.FC<ProfileSkeletonProps> = ({
  className,
}) => {
  return (
    <div className={cn('grid grid-cols-1 md:grid-cols-3 gap-8', className)}>
      {/* Sidebar Skeleton */}
      <div className="md:col-span-1">
        <div className="rounded-xl border bg-white p-6 shadow-sm dark:bg-neutral-900 text-center space-y-4">
          <div className="flex justify-center">
            <Skeleton variant="circle" className="h-32 w-32" animation="wave" />
          </div>
          <div className="space-y-2 flex flex-col items-center">
            <Skeleton className="h-6 w-32" animation="wave" />
            <Skeleton className="h-4 w-24" animation="wave" />
          </div>
          <div className="space-y-3 pt-6">
            <Skeleton className="h-10 w-full" animation="wave" />
            <Skeleton className="h-10 w-full" animation="wave" />
          </div>
          <Skeleton className="h-10 w-full mt-8" animation="wave" />
        </div>
      </div>

      {/* Content Skeleton */}
      <div className="md:col-span-2 space-y-6">
        <div className="flex space-x-2 overflow-hidden pb-2">
          {[1, 2, 3, 4, 5].map((i) => (
            <Skeleton key={i} className="h-10 w-24 shrink-0" animation="wave" />
          ))}
        </div>
        <div className="rounded-xl border bg-white p-6 shadow-sm dark:bg-neutral-900 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Skeleton className="h-4 w-20" animation="wave" />
              <Skeleton className="h-10 w-full" animation="wave" />
            </div>
            <div className="space-y-2">
              <Skeleton className="h-4 w-20" animation="wave" />
              <Skeleton className="h-10 w-full" animation="wave" />
            </div>
          </div>
          <div className="space-y-2">
            <Skeleton className="h-4 w-20" animation="wave" />
            <Skeleton className="h-32 w-full" animation="wave" />
          </div>
          <div className="flex justify-end pt-4 border-t border-neutral-50 dark:border-neutral-800">
            <Skeleton className="h-10 w-32" animation="wave" />
          </div>
        </div>
      </div>
    </div>
  );
};
