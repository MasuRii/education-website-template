import { useStore } from '@nanostores/react';
import { 
  ArrowLeft, 
  ArrowRight, 
  CheckCircle2,
  Circle
} from 'lucide-react';
import React, { useEffect, useMemo } from 'react';

import { markLessonComplete, markLessonIncomplete, progress } from '../../stores/progressStore';
import type { Lesson } from '../../types';
import { cn } from '../../utils/cn';

interface LessonNavigatorProps {
  courseId: string;
  lessons: Lesson[];
  currentLessonId: string;
  onLessonChange: (lessonId: string) => void;
  className?: string;
}

export const LessonNavigator: React.FC<LessonNavigatorProps> = ({
  courseId,
  lessons,
  currentLessonId,
  onLessonChange,
  className
}) => {
  const { completedLessons } = useStore(progress);
  const courseCompletedLessons = completedLessons[courseId] || [];
  
  const sortedLessons = useMemo(() => 
    [...lessons].sort((a, b) => a.order - b.order),
  [lessons]);

  const currentIndex = sortedLessons.findIndex(l => l.id === currentLessonId);
  const prevLesson = currentIndex > 0 ? sortedLessons[currentIndex - 1] : null;
  const nextLesson = currentIndex < sortedLessons.length - 1 ? sortedLessons[currentIndex + 1] : null;
  const currentLesson = sortedLessons[currentIndex];
  const isCompleted = courseCompletedLessons.includes(currentLessonId);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if user is typing in an input
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }

      if (e.key === 'ArrowLeft' && prevLesson) {
        onLessonChange(prevLesson.id);
      } else if (e.key === 'ArrowRight' && nextLesson) {
        onLessonChange(nextLesson.id);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [prevLesson, nextLesson, onLessonChange]);

  const toggleCompletion = () => {
    if (isCompleted) {
      markLessonIncomplete(courseId, currentLessonId, lessons.length);
    } else {
      markLessonComplete(courseId, currentLessonId, lessons.length);
    }
  };

  return (
    <div className={cn('flex flex-col gap-6 w-full max-w-4xl mx-auto', className)}>
      {/* Top Navigation Bar */}
      <div className="flex items-center justify-between p-4 bg-surface-primary border border-border-subtle rounded-2xl shadow-sm">
        <div className="flex items-center gap-4">
          <button
            onClick={() => prevLesson && onLessonChange(prevLesson.id)}
            disabled={!prevLesson}
            className={cn(
              'p-2 rounded-xl transition-all',
              prevLesson 
                ? 'hover:bg-surface-secondary text-text-primary active:scale-95' 
                : 'text-text-tertiary cursor-not-allowed opacity-50'
            )}
            title={prevLesson ? `Previous: ${prevLesson.title}` : 'First lesson'}
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          
          <div className="hidden sm:block border-l border-border-subtle h-8" />
          
          <div className="hidden sm:flex flex-col">
            <span className="text-[10px] font-bold text-text-tertiary uppercase tracking-widest leading-none mb-1">
              Lesson {currentIndex + 1} of {lessons.length}
            </span>
            <span className="text-sm font-bold text-text-primary line-clamp-1 max-w-[200px] lg:max-w-[400px]">
              {currentLesson?.title}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={toggleCompletion}
            className={cn(
              'flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all active:scale-95',
              isCompleted 
                ? 'bg-emerald-500/10 text-emerald-600 border border-emerald-500/20' 
                : 'bg-surface-secondary text-text-secondary border border-border-subtle hover:bg-surface-tertiary hover:text-text-primary'
            )}
          >
            {isCompleted ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>Completed</span>
              </>
            ) : (
              <>
                <Circle className="w-4 h-4" />
                <span>Mark Complete</span>
              </>
            )}
          </button>

          <div className="border-l border-border-subtle h-8 mx-1" />

          <button
            onClick={() => nextLesson && onLessonChange(nextLesson.id)}
            disabled={!nextLesson}
            className={cn(
              'flex items-center gap-2 px-5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all',
              nextLesson 
                ? 'bg-brand-primary text-white shadow-md hover:bg-brand-secondary active:scale-95 shadow-brand-primary/20' 
                : 'bg-surface-secondary text-text-tertiary cursor-not-allowed opacity-50'
            )}
          >
            <span>Next</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Progress Summary (Mobile) */}
      <div className="sm:hidden flex flex-col px-2">
        <span className="text-[10px] font-bold text-text-tertiary uppercase tracking-widest mb-1">
          Currently Viewing
        </span>
        <h1 className="text-lg font-bold text-text-primary leading-tight">
          {currentLesson?.title}
        </h1>
        <div className="mt-3 bg-surface-secondary/50 h-1.5 rounded-full overflow-hidden">
          <div 
            className="h-full bg-brand-primary transition-all duration-500" 
            style={{ width: `${((currentIndex + 1) / lessons.length) * 100}%` }}
          />
        </div>
        <div className="flex justify-between mt-2">
          <span className="text-[10px] font-bold text-text-tertiary uppercase">
            Lesson {currentIndex + 1}
          </span>
          <span className="text-[10px] font-bold text-text-tertiary uppercase">
            {Math.round(((currentIndex + 1) / lessons.length) * 100)}% Course Position
          </span>
        </div>
      </div>
    </div>
  );
};
