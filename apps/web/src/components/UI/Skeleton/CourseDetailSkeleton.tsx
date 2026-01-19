import React from 'react';

import { cn } from '../../../utils/cn';
import { Skeleton } from './Skeleton';

export interface CourseDetailSkeletonProps {
  className?: string;
}

/**
 * A skeleton for the CourseDetail page layout.
 */
export const CourseDetailSkeleton: React.FC<CourseDetailSkeletonProps> = ({
  className,
}) => {
  return (
    <div
      className={cn('bg-white dark:bg-neutral-950', className)}
      data-testid="course-detail-skeleton"
    >
      {/* Hero Skeleton */}
      <div className="bg-neutral-900 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-6">
              <div className="flex gap-2">
                <Skeleton
                  className="h-6 w-20 bg-neutral-800"
                  animation="wave"
                />
                <Skeleton
                  className="h-6 w-16 bg-neutral-800"
                  animation="wave"
                />
              </div>
              <Skeleton
                className="h-12 w-3/4 bg-neutral-800"
                animation="wave"
              />
              <div className="space-y-2">
                <Skeleton
                  className="h-4 w-full bg-neutral-800"
                  animation="wave"
                />
                <Skeleton
                  className="h-4 w-5/6 bg-neutral-800"
                  animation="wave"
                />
              </div>
              <div className="flex gap-6">
                <Skeleton
                  className="h-5 w-32 bg-neutral-800"
                  animation="wave"
                />
                <Skeleton
                  className="h-5 w-40 bg-neutral-800"
                  animation="wave"
                />
              </div>
              <div className="flex gap-6 pt-2">
                <Skeleton
                  className="h-5 w-48 bg-neutral-800"
                  animation="wave"
                />
                <Skeleton
                  className="h-5 w-32 bg-neutral-800"
                  animation="wave"
                />
                <Skeleton
                  className="h-5 w-24 bg-neutral-800"
                  animation="wave"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content Skeleton */}
          <div className="lg:col-span-2 space-y-12">
            {/* What you'll learn */}
            <div className="p-6 border border-neutral-200 dark:border-neutral-800 rounded-xl space-y-6 bg-white dark:bg-neutral-900 shadow-sm">
              <Skeleton className="h-8 w-48" animation="wave" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <Skeleton
                      className="h-5 w-5 rounded-full"
                      animation="wave"
                    />
                    <Skeleton className="h-4 w-3/4" animation="wave" />
                  </div>
                ))}
              </div>
            </div>

            {/* Curriculum */}
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <Skeleton className="h-8 w-48" animation="wave" />
                <Skeleton className="h-4 w-32" animation="wave" />
              </div>
              <div className="border border-neutral-200 dark:border-neutral-800 rounded-xl overflow-hidden shadow-sm bg-white dark:bg-neutral-900">
                <div className="p-4 bg-neutral-50 dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800">
                  <Skeleton className="h-5 w-24" animation="wave" />
                </div>
                <div className="p-4 space-y-4">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="flex items-center justify-between">
                      <div className="flex items-center gap-3 w-full">
                        <Skeleton className="h-5 w-5" animation="wave" />
                        <Skeleton className="h-4 w-1/2" animation="wave" />
                      </div>
                      <Skeleton className="h-4 w-12" animation="wave" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Instructor */}
            <div className="space-y-6">
              <Skeleton className="h-8 w-40" animation="wave" />
              <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 p-6 bg-white dark:bg-neutral-900 shadow-sm flex flex-col md:flex-row gap-6">
                <Skeleton
                  variant="circle"
                  className="h-24 w-24 shrink-0"
                  animation="wave"
                />
                <div className="space-y-4 flex-1">
                  <div className="space-y-2">
                    <Skeleton className="h-6 w-48" animation="wave" />
                    <Skeleton className="h-4 w-32" animation="wave" />
                  </div>
                  <div className="flex gap-4">
                    <Skeleton className="h-4 w-24" animation="wave" />
                    <Skeleton className="h-4 w-24" animation="wave" />
                    <Skeleton className="h-4 w-24" animation="wave" />
                  </div>
                  <Skeleton className="h-16 w-full" animation="wave" />
                </div>
              </div>
            </div>
          </div>

          {/* Sticky Card Skeleton (Desktop) */}
          <div className="hidden lg:block">
            <div className="sticky top-24 border border-neutral-200 dark:border-neutral-800 rounded-xl overflow-hidden shadow-xl bg-white dark:bg-neutral-900">
              <Skeleton className="aspect-video w-full" animation="wave" />
              <div className="p-6 space-y-6">
                <Skeleton className="h-10 w-24" animation="wave" />
                <div className="space-y-4">
                  <Skeleton
                    className="h-14 w-full rounded-lg"
                    animation="wave"
                  />
                  <Skeleton
                    className="h-12 w-full rounded-lg"
                    animation="wave"
                  />
                </div>
                <div className="space-y-4 pt-4 border-t border-neutral-100 dark:border-neutral-800">
                  <Skeleton className="h-4 w-32 mb-2" animation="wave" />
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <Skeleton className="h-5 w-5" animation="wave" />
                      <Skeleton className="h-4 w-full" animation="wave" />
                    </div>
                  ))}
                </div>
                <div className="flex justify-between pt-4 border-t border-neutral-100 dark:border-neutral-800">
                  <Skeleton className="h-4 w-12" animation="wave" />
                  <Skeleton className="h-4 w-24" animation="wave" />
                  <Skeleton className="h-4 w-20" animation="wave" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
