import { useStore } from '@nanostores/react';
import React, { useMemo } from 'react';

import { progress } from '../../stores/progressStore';
import type { Lesson } from '../../types';
import { cn } from '../../utils/cn';
import { ModuleProgress } from './ModuleProgress';

interface ModuleProgressTrackerProps {
  courseId: string;
  lessons: Lesson[];
  className?: string;
}

interface Module {
  title: string;
  lessons: Lesson[];
}

export const ModuleProgressTracker: React.FC<ModuleProgressTrackerProps> = ({
  courseId,
  lessons,
  className,
}) => {
  const { completedLessons } = useStore(progress);
  const courseCompletedLessons = useMemo(() => completedLessons[courseId] || [], [completedLessons, courseId]);

  // Group lessons into modules (using the same logic as CourseOutline/CurriculumDisplay)
  const modules = useMemo(() => {
    const grouped: Module[] = [];
    let currentModule: Module | null = null;

    [...lessons].sort((a, b) => a.order - b.order).forEach((lesson, index) => {
      const moduleName = lesson.section || `Module ${Math.floor(index / 5) + 1}`;
      
      if (!currentModule || currentModule.title !== moduleName) {
        currentModule = { title: moduleName, lessons: [] };
        grouped.push(currentModule);
      }
      
      currentModule.lessons.push(lesson);
    });

    return grouped;
  }, [lessons]);

  // Unlock logic: A module is locked if any previous module is not complete
  const moduleStates = useMemo(() => {
    let previousComplete = true;
    return modules.map((module, index) => {
      const completedCount = module.lessons.filter(l => courseCompletedLessons.includes(l.id)).length;
      const isComplete = completedCount === module.lessons.length;
      
      // A module is locked if the previous one was not completed
      // The first module (index 0) is never locked by progress
      const isLocked = index === 0 ? false : !previousComplete;
      
      const prevModule = index > 0 ? modules[index - 1] : undefined;
      const state = {
        ...module,
        isLocked,
        isComplete,
        prerequisites: prevModule ? [prevModule.title] : []
      };
      
      previousComplete = isComplete;
      return state;
    });
  }, [modules, courseCompletedLessons]);

  return (
    <div className={cn('space-y-6', className)}>
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-bold text-text-primary">Curriculum Progress</h3>
          <p className="text-sm text-text-secondary mt-1">Modules are unlocked sequentially as you progress</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {moduleStates.map((module) => (
          <ModuleProgress
            key={module.title}
            courseId={courseId}
            moduleTitle={module.title}
            lessons={module.lessons}
            isLocked={module.isLocked}
            prerequisites={module.isLocked ? module.prerequisites : []}
          />
        ))}
      </div>
    </div>
  );
};
