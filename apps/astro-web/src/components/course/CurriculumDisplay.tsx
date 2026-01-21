import { useStore } from '@nanostores/react';
import { AnimatePresence, motion } from 'framer-motion';
import { 
  CheckCircle2, 
  ChevronDown, 
  Circle, 
  Clock, 
  FileText, 
  HelpCircle, 
  Lock, 
  Video
} from 'lucide-react';
import React, { useMemo, useState } from 'react';

import { progress } from '../../stores/progressStore';
import type { Lesson } from '../../types';
import { cn } from '../../utils/cn';
import { Badge } from '../ui/Badge';
import { ProgressBar } from '../ui/ProgressBar';

interface CurriculumDisplayProps {
  courseId: string;
  lessons: Lesson[];
  isEnrolled?: boolean;
  className?: string;
}

interface Module {
  title: string;
  lessons: Lesson[];
}

export const CurriculumDisplay: React.FC<CurriculumDisplayProps> = ({
  courseId,
  lessons,
  isEnrolled = false,
  className
}) => {
  const { completedLessons } = useStore(progress);
  const courseCompletedLessons = completedLessons[courseId] || [];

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

  const getModuleId = (title: string) => `curr-module-${title.replace(/\s+/g, '-').toLowerCase()}`;

  const expandAll = () => {
    const all: Record<string, boolean> = {};
    modules.forEach(mod => all[mod.title] = true);
    setExpandedModules(all);
  };

  const collapseAll = () => {
    const none: Record<string, boolean> = {};
    modules.forEach(mod => none[mod.title] = false);
    setExpandedModules(none);
  };

  const totalDuration = lessons.reduce((acc, curr) => acc + (curr.duration || 0), 0);

  const getLessonIcon = (lesson: Lesson) => {
    if (courseCompletedLessons.includes(lesson.id)) {
      return <CheckCircle2 className="w-4 h-4 text-emerald-500" />;
    }
    
    if (!isEnrolled && !lesson.isFree) {
      return <Lock className="w-4 h-4 text-text-tertiary" />;
    }

    switch (lesson.type) {
      case 'video': return <Video className="w-4 h-4" />;
      case 'quiz': return <HelpCircle className="w-4 h-4" />;
      case 'text': return <FileText className="w-4 h-4" />;
      case 'assignment': return <Circle className="w-4 h-4" />;
      default: return <Circle className="w-4 h-4" />;
    }
  };

  const formatDuration = (minutes: number) => {
    if (minutes < 60) return `${minutes}m`;
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return m > 0 ? `${h}h ${m}m` : `${h}h`;
  };

  return (
    <div className={cn('space-y-6', className)}>
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-text-primary">Course Content</h2>
          <p className="text-sm text-text-secondary mt-1">
            {modules.length} modules • {lessons.length} lessons • {formatDuration(totalDuration)} total length
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={expandAll}
            className="text-xs font-bold text-brand-primary hover:text-brand-secondary transition-colors uppercase tracking-widest"
          >
            Expand All
          </button>
          <span className="text-text-tertiary">•</span>
          <button 
            onClick={collapseAll}
            className="text-xs font-bold text-brand-primary hover:text-brand-secondary transition-colors uppercase tracking-widest"
          >
            Collapse All
          </button>
        </div>
      </div>

      {/* Modules List */}
      <div className="space-y-4">
        {modules.map((module, modIndex) => {
          const moduleCompletedCount = module.lessons.filter(l => courseCompletedLessons.includes(l.id)).length;
          const moduleProgress = Math.round((moduleCompletedCount / module.lessons.length) * 100);
          const isExpanded = expandedModules[module.title];

          return (
            <div 
              key={module.title}
              className={cn(
                'border rounded-2xl overflow-hidden transition-all duration-300',
                isExpanded ? 'border-brand-primary/20 ring-1 ring-brand-primary/10 shadow-lg' : 'border-border-subtle bg-surface-primary hover:border-brand-primary/20'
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
                  isExpanded ? 'bg-brand-primary/5' : 'bg-surface-primary hover:bg-surface-secondary/30'
                )}
                aria-expanded={isExpanded}
                aria-controls={getModuleId(module.title)}
              >
                <div className="flex-1 min-w-0 mr-4">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-bold text-brand-primary uppercase tracking-[0.2em]">Module {modIndex + 1}</span>
                    {isEnrolled && moduleProgress === 100 && (
                      <Badge variant="success" size="sm" className="uppercase tracking-tighter">Completed</Badge>
                    )}
                  </div>
                  <h3 className="font-bold text-text-primary text-base sm:text-lg line-clamp-1">{module.title}</h3>
                  <div className="flex items-center gap-3 mt-1 text-xs text-text-tertiary">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {formatDuration(module.lessons.reduce((acc, curr) => acc + (curr.duration || 0), 0))}
                    </span>
                    <span>•</span>
                    <span>{module.lessons.length} lessons</span>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  {isEnrolled && moduleProgress > 0 && moduleProgress < 100 && (
                    <div className="hidden sm:block w-16">
                      <ProgressBar value={moduleProgress} size="sm" variant="primary" />
                    </div>
                  )}
                  <div className={cn('p-2 rounded-full bg-surface-secondary/50 transition-transform duration-300', isExpanded && 'rotate-180')}>
                    <ChevronDown className="w-5 h-5 text-text-secondary" />
                  </div>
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
                    <div className="border-t border-border-subtle p-2 bg-surface-primary/50">
                      {module.lessons.map((lesson) => {
                        const isCompleted = courseCompletedLessons.includes(lesson.id);
                        return (
                          <div 
                            key={lesson.id}
                            className={cn(
                              'group flex items-center justify-between p-3 sm:p-4 rounded-xl transition-all duration-200',
                              isCompleted ? 'bg-emerald-500/5' : 'hover:bg-surface-secondary/50'
                            )}
                          >
                            <div className="flex items-center gap-3 sm:gap-4 flex-1 min-w-0 mr-4">
                              <div className={cn(
                                'flex items-center justify-center w-8 h-8 rounded-full shrink-0',
                                isCompleted ? 'bg-emerald-500/10 text-emerald-500' : 'bg-surface-secondary text-text-tertiary group-hover:bg-brand-primary/10 group-hover:text-brand-primary transition-colors'
                              )}>
                                {getLessonIcon(lesson)}
                              </div>
                              <div className="min-w-0">
                                <p className={cn(
                                  'text-sm font-semibold transition-colors truncate',
                                  isCompleted ? 'text-emerald-700 dark:text-emerald-400' : 'text-text-primary group-hover:text-brand-primary'
                                )}>
                                  {lesson.title}
                                </p>
                                <div className="flex items-center gap-2 mt-0.5">
                                  {lesson.type && (
                                    <span className="text-[10px] font-bold text-text-tertiary uppercase tracking-widest">{lesson.type}</span>
                                  )}
                                  {lesson.isFree && !isEnrolled && (
                                    <Badge variant="success" size="sm" className="text-[9px] h-4 py-0">Preview</Badge>
                                  )}
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-4 text-xs font-medium text-text-tertiary">
                              <span className="hidden xs:inline">{formatDuration(lesson.duration)}</span>
                              {!isEnrolled && !lesson.isFree && (
                                <Lock className="w-3.5 h-3.5" />
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
};
