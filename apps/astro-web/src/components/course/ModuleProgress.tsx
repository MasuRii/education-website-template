import { useStore } from '@nanostores/react';
import { CheckCircle2, Lock } from 'lucide-react';
import React, { useMemo } from 'react';

import { progress } from '../../stores/progressStore';
import type { Lesson } from '../../types';
import { cn } from '../../utils/cn';
import { ProgressBar } from '../ui/ProgressBar';

interface ModuleProgressProps {
  courseId: string;
  moduleTitle: string;
  lessons: Lesson[];
  prerequisites?: string[]; // Titles of required modules
  isLocked?: boolean;
  className?: string;
}

export const ModuleProgress: React.FC<ModuleProgressProps> = ({
  courseId,
  moduleTitle,
  lessons,
  prerequisites = [],
  isLocked = false,
  className,
}) => {
  const { completedLessons } = useStore(progress);
  const courseCompletedLessons = useMemo(() => completedLessons[courseId] || [], [completedLessons, courseId]);

  const stats = useMemo(() => {
    const total = lessons.length;
    const completed = lessons.filter(l => courseCompletedLessons.includes(l.id)).length;
    const remaining = total - completed;
    const percentage = total > 0 ? (completed / total) * 100 : 0;
    
    return { total, completed, remaining, percentage };
  }, [lessons, courseCompletedLessons]);

  const isComplete = stats.percentage === 100;

  return (
    <div className={cn(
      'p-5 rounded-2xl border transition-all duration-300',
      isLocked 
        ? 'bg-surface-secondary/50 border-border-subtle grayscale' 
        : isComplete 
          ? 'bg-emerald-500/5 border-emerald-500/20 shadow-sm'
          : 'bg-surface-primary border-border-subtle shadow-sm hover:shadow-md',
      className
    )}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1.5">
            <h4 className={cn(
              'font-bold text-sm uppercase tracking-wider',
              isLocked ? 'text-text-tertiary' : 'text-brand-primary'
            )}>
              {moduleTitle}
            </h4>
            {isComplete && (
              <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full uppercase tracking-tight">
                <CheckCircle2 className="w-3 h-3" />
                Completed
              </span>
            )}
            {isLocked && (
              <span className="flex items-center gap-1 text-[10px] font-bold text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded-full uppercase tracking-tight">
                <Lock className="w-3 h-3" />
                Locked
              </span>
            )}
          </div>
          
          <div className="flex items-center gap-3 text-xs text-text-tertiary">
            <span className="font-medium">{stats.completed} / {stats.total} Lessons</span>
            {stats.remaining > 0 && !isLocked && (
              <>
                <span className="w-1 h-1 rounded-full bg-text-tertiary/30" />
                <span className="font-medium text-brand-secondary">{stats.remaining} remaining</span>
              </>
            )}
          </div>
        </div>

        {isLocked && prerequisites.length > 0 && (
          <div className="text-right">
            <p className="text-[10px] font-bold text-text-tertiary uppercase mb-1">Prerequisites</p>
            <div className="flex flex-wrap justify-end gap-1">
              {prerequisites.map(p => (
                <span key={p} className="text-[9px] font-medium bg-surface-secondary border border-border-subtle px-1.5 py-0.5 rounded text-text-secondary">
                  {p}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      <ProgressBar 
        value={stats.percentage} 
        variant={isComplete ? 'complete' : isLocked ? 'locked' : 'in-progress'}
        size="sm"
        className="mb-4"
      />

      {isLocked ? (
        <div className="flex items-center gap-3 p-3 rounded-xl bg-amber-500/5 border border-amber-500/10">
          <div className="p-2 rounded-lg bg-amber-500/10 text-amber-500">
            <Lock className="w-4 h-4" />
          </div>
          <div>
            <p className="text-xs font-bold text-amber-700 dark:text-amber-400">Module Locked</p>
            <p className="text-[10px] text-amber-600/80 dark:text-amber-400/60 font-medium leading-relaxed">
              Complete previous modules to unlock this content.
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-2">
          {lessons.slice(0, 4).map((lesson, idx) => {
            const isLessonCompleted = courseCompletedLessons.includes(lesson.id);
            return (
              <div 
                key={lesson.id}
                className={cn(
                  'flex items-center gap-2 p-2 rounded-lg border text-[11px] font-medium transition-colors',
                  isLessonCompleted 
                    ? 'bg-emerald-500/5 border-emerald-500/10 text-emerald-700 dark:text-emerald-400' 
                    : 'bg-surface-secondary/50 border-border-subtle text-text-secondary'
                )}
              >
                {isLessonCompleted ? (
                  <CheckCircle2 className="w-3 h-3 shrink-0" />
                ) : (
                  <span className="w-3 h-3 rounded-full border border-current/20 flex items-center justify-center text-[8px] shrink-0">
                    {idx + 1}
                  </span>
                )}
                <span className="truncate">{lesson.title}</span>
              </div>
            );
          })}
          {stats.total > 4 && (
            <div className="col-span-2 text-center mt-1">
              <p className="text-[10px] font-bold text-text-tertiary uppercase tracking-widest cursor-default">
                + {stats.total - 4} more lessons
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
