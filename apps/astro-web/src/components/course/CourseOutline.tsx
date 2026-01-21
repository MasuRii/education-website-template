import { useStore } from '@nanostores/react';
import { AnimatePresence, motion } from 'framer-motion';
import { 
  BookOpen, 
  CheckCircle2, 
  ChevronDown, 
  Circle, 
  Clock, 
  FileText, 
  HelpCircle, 
  Play} from 'lucide-react';
import React, { useMemo, useState } from 'react';

import { progress } from '../../stores/progressStore';
import type { Lesson } from '../../types';
import { cn } from '../../utils/cn';

interface CourseOutlineProps {
  courseId: string;
  lessons: Lesson[];
  isEnrolled?: boolean;
  className?: string;
  onLessonSelect?: (lessonId: string) => void;
}

interface Module {
  title: string;
  lessons: Lesson[];
}

export const CourseOutline: React.FC<CourseOutlineProps> = ({
  courseId,
  lessons,
  isEnrolled = false,
  className,
  onLessonSelect
}) => {
  const { completedLessons } = useStore(progress);
  const courseCompletedLessons = completedLessons[courseId] || [];

  // Group lessons into modules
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

  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    modules.forEach((mod, index) => {
      initial[mod.title] = index === 0; // Expand first module by default
    });
    return initial;
  });

  const toggleModule = (title: string) => {
    setExpandedModules(prev => ({
      ...prev,
      [title]: !prev[title]
    }));
  };

  const getModuleId = (title: string) => `module-${title.replace(/\s+/g, '-').toLowerCase()}`;

  const formatDuration = (minutes: number) => {
    if (minutes < 60) return `${minutes}m`;
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return m > 0 ? `${h}h ${m}m` : `${h}h`;
  };

  const getLessonIcon = (type: string) => {
    switch (type) {
      case 'video': return <Play className="w-3.5 h-3.5" />;
      case 'quiz': return <HelpCircle className="w-3.5 h-3.5" />;
      case 'text': return <FileText className="w-3.5 h-3.5" />;
      case 'reading': return <BookOpen className="w-3.5 h-3.5" />;
      default: return <Circle className="w-3.5 h-3.5" />;
    }
  };

  return (
    <div className={cn('flex flex-col gap-3', className)}>
      {modules.map((module, modIndex) => {
        const isExpanded = expandedModules[module.title];
        const moduleDuration = module.lessons.reduce((acc, curr) => acc + (curr.duration || 0), 0);
        const completedInModule = module.lessons.filter(l => courseCompletedLessons.includes(l.id)).length;
        const isModuleComplete = isEnrolled && completedInModule === module.lessons.length;

        return (
          <div 
            key={module.title}
            className={cn(
              'group border rounded-2xl overflow-hidden transition-all duration-300',
              isExpanded 
                ? 'border-brand-primary/20 ring-1 ring-brand-primary/10 shadow-lg bg-surface-primary' 
                : 'border-border-subtle bg-surface-primary hover:border-brand-primary/20 hover:shadow-md'
            )}
          >
            {/* Module Header */}
            <button
              onClick={() => toggleModule(module.title)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  toggleModule(module.title);
                }
              }}
              className={cn(
                'w-full flex items-center justify-between p-4 sm:p-5 text-left transition-colors outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/50',
                isExpanded ? 'bg-brand-primary/5' : 'bg-transparent hover:bg-surface-secondary/30'
              )}
              aria-expanded={isExpanded}
              aria-controls={getModuleId(module.title)}
            >
              <div className="flex-1 min-w-0 mr-4">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] font-bold text-brand-primary uppercase tracking-[0.2em]">Module {modIndex + 1}</span>
                  {isModuleComplete && (
                    <span className="flex items-center gap-1 text-[9px] font-bold text-emerald-500 uppercase bg-emerald-500/10 px-1.5 py-0.5 rounded-full tracking-wider">
                      <CheckCircle2 className="w-2.5 h-2.5" />
                      Completed
                    </span>
                  )}
                </div>
                <h3 className="font-bold text-text-primary text-base sm:text-lg line-clamp-1 transition-colors group-hover:text-brand-primary">
                  {module.title}
                </h3>
                <div className="flex items-center gap-3 mt-1.5 text-xs text-text-tertiary">
                  <span className="flex items-center gap-1 font-medium">
                    <Clock className="w-3 h-3" />
                    {formatDuration(moduleDuration)}
                  </span>
                  <span className="w-1 h-1 rounded-full bg-text-tertiary/30" />
                  <span className="font-medium">{module.lessons.length} lessons</span>
                </div>
              </div>
              <div className={cn(
                'p-2 rounded-xl transition-all duration-300',
                isExpanded ? 'bg-brand-primary/10 text-brand-primary rotate-180' : 'bg-surface-secondary text-text-tertiary group-hover:bg-brand-primary/10 group-hover:text-brand-primary'
              )}>
                <ChevronDown className="w-5 h-5" />
              </div>
            </button>

            {/* Lessons List */}
            <AnimatePresence initial={false}>
              {isExpanded && (
                <motion.div
                  id={getModuleId(module.title)}
                  role="region"
                  aria-label={`${module.title} lessons`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.04, 0.62, 0.23, 0.98] }}
                >
                  <div className="border-t border-border-subtle bg-surface-secondary/10 p-2 sm:p-3">
                    <div className="space-y-1">
                      {module.lessons.map((lesson, idx) => {
                        const isCompleted = courseCompletedLessons.includes(lesson.id);
                        return (
                          <button
                            key={lesson.id}
                            onClick={() => onLessonSelect?.(lesson.id)}
                            className={cn(
                              'w-full flex items-center justify-between p-3 rounded-xl transition-all duration-200 group/lesson text-left outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/50',
                              isCompleted ? 'bg-emerald-500/5' : 'hover:bg-surface-primary hover:shadow-sm'
                            )}
                          >
                            <div className="flex items-center gap-3 flex-1 min-w-0 mr-4">
                              <div className={cn(
                                'flex items-center justify-center w-8 h-8 rounded-lg shrink-0 transition-colors',
                                isCompleted 
                                  ? 'bg-emerald-500/10 text-emerald-500' 
                                  : 'bg-surface-primary shadow-sm text-text-tertiary group-hover/lesson:bg-brand-primary/10 group-hover/lesson:text-brand-primary'
                              )}>
                                {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : getLessonIcon(lesson.type || 'text')}
                              </div>
                              <div className="min-w-0">
                                <p className={cn(
                                  'text-sm font-semibold transition-colors truncate',
                                  isCompleted ? 'text-emerald-700 dark:text-emerald-400' : 'text-text-primary group-hover/lesson:text-brand-primary'
                                )}>
                                  {idx + 1}. {lesson.title}
                                </p>
                                <div className="flex items-center gap-2 mt-0.5">
                                  <span className="text-[10px] font-bold text-text-tertiary uppercase tracking-widest">{lesson.type || 'lesson'}</span>
                                  {lesson.isFree && !isEnrolled && (
                                    <span className="text-[9px] font-bold text-emerald-600 dark:text-emerald-400 uppercase bg-emerald-500/10 px-1.5 py-0 h-4 flex items-center rounded-full tracking-wider">Preview</span>
                                  )}
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-3 text-xs font-bold text-text-tertiary">
                              <span className="tabular-nums">{formatDuration(lesson.duration)}</span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
};
