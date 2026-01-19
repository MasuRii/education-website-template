import React from 'react';

import { cn } from '../../../utils/cn';
import { Skeleton } from './Skeleton';

export interface StatsSkeletonProps {
  className?: string;
}

/**
 * A skeleton for dashboard statistic cards.
 */
export const StatsSkeleton: React.FC<StatsSkeletonProps> = ({ className }) => {
  return (
    <div
      className={cn(
        'overflow-hidden rounded-xl border bg-white p-6 shadow-sm dark:bg-neutral-900',
        className
      )}
    >
      <div className="flex items-center justify-between">
        <div className="space-y-2 flex-1">
          <Skeleton className="h-4 w-24" animation="wave" />
          <Skeleton className="h-8 w-16" animation="wave" />
        </div>
        <Skeleton className="h-12 w-12 rounded-xl" animation="wave" />
      </div>
    </div>
  );
};
