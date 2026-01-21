import { useStore } from '@nanostores/react';
import { AnimatePresence,motion } from 'framer-motion';
import { CheckCircle2, ChevronDown, Circle, FileText, HelpCircle,PlayCircle } from 'lucide-react';
import React, { useMemo,useState } from 'react';

import { progress } from '../../stores/progressStore';
import type { Lesson } from '../../types';
import { cn } from '../../utils/cn';

interface TableOfContentsProps {
  courseId: string;
  lessons: Lesson[];
  currentLessonId?: string;
  onLessonSelect?: (lessonId: string) => void;
  className?: string;
}

interface Section {
  title: string;
  lessons: Lesson[];
}

export const TableOfContents: React.FC<TableOfContentsProps> = ({
  courseId,
  lessons,
  currentLessonId,
  onLessonSelect,
  className
}) => {
  const { completedLessons } = useStore(progress);
  const courseCompletedLessons = completedLessons[courseId] || [];

  const sections = useMemo(() => {
    const grouped: Section[] = [];
    let currentSection: Section | null = null;

    lessons.forEach((lesson, index) => {
      // Use lesson.section if available, otherwise group every 5 lessons
      const sectionName = lesson.section || `Introduction to Module ${Math.floor(index / 5) + 1}`;
      
      if (!currentSection || currentSection.title !== sectionName) {
        currentSection = { title: sectionName, lessons: [] };
        grouped.push(currentSection);
      }
      
      currentSection.lessons.push(lesson);
    });

    return grouped;
  }, [lessons]);

  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    sections.forEach((section, index) => {
      // Expand first section and section containing current lesson
      const hasCurrentLesson = section.lessons.some(l => l.id === currentLessonId);
      initial[section.title] = index === 0 || hasCurrentLesson;
    });
    return initial;
  });

  const toggleSection = (title: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [title]: !prev[title]
    }));
  };

  const getLessonIcon = (lesson: Lesson) => {
    if (courseCompletedLessons.includes(lesson.id)) {
      return <CheckCircle2 className="w-4 h-4 text-emerald-500" />;
    }
    
    switch (lesson.type) {
      case 'video': return <PlayCircle className="w-4 h-4" />;
      case 'quiz': return <HelpCircle className="w-4 h-4" />;
      case 'text': return <FileText className="w-4 h-4" />;
      default: return <Circle className="w-4 h-4" />;
    }
  };

  const handleLessonKeyDown = (e: React.KeyboardEvent, lessonId: string) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onLessonSelect?.(lessonId);
    }
  };

  return (
    <div className={cn('flex flex-col gap-3', className)}>
      {sections.map((section, sIdx) => (
        <div key={section.title} className="border border-border-subtle rounded-2xl overflow-hidden bg-surface-primary shadow-sm">
          <button
            onClick={() => toggleSection(section.title)}
            className="w-full flex items-center justify-between p-5 bg-surface-secondary/20 hover:bg-surface-secondary/40 transition-colors text-left group"
            aria-expanded={expandedSections[section.title]}
          >
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-text-tertiary uppercase tracking-[0.2em] mb-1">Module {sIdx + 1}</span>
              <h4 className="font-bold text-text-primary group-hover:text-brand-primary transition-colors">{section.title}</h4>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-xs font-bold text-text-tertiary bg-surface-secondary px-2 py-0.5 rounded-full">
                {section.lessons.filter(l => courseCompletedLessons.includes(l.id)).length} / {section.lessons.length}
              </span>
              <div className={cn('transition-transform duration-300', expandedSections[section.title] && 'rotate-180')}>
                <ChevronDown className="w-5 h-5 text-text-tertiary" />
              </div>
            </div>
          </button>

          <AnimatePresence initial={false}>
            {expandedSections[section.title] && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="overflow-hidden"
              >
                <div className="flex flex-col border-t border-border-subtle">
                  {section.lessons.map((lesson) => (
                    <button
                      key={lesson.id}
                      onClick={() => onLessonSelect?.(lesson.id)}
                      onKeyDown={(e) => handleLessonKeyDown(e, lesson.id)}
                      aria-current={currentLessonId === lesson.id ? 'step' : undefined}
                      className={cn(
                        'flex items-center gap-4 p-4 pl-6 hover:bg-surface-secondary/50 transition-all text-left group border-b border-border-subtle last:border-0',
                        currentLessonId === lesson.id && 'bg-brand-primary/5 border-l-4 border-l-brand-primary pl-5'
                      )}
                    >
                      <div className={cn(
                        'shrink-0 transition-colors',
                        currentLessonId === lesson.id ? 'text-brand-primary' : 'text-text-tertiary group-hover:text-brand-primary'
                      )}>
                        {getLessonIcon(lesson)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={cn(
                          'text-sm font-bold truncate transition-colors',
                          currentLessonId === lesson.id ? 'text-brand-primary' : 'text-text-secondary group-hover:text-text-primary'
                        )}>
                          {lesson.title}
                        </p>
                        <div className="flex items-center gap-2 mt-0.5">
                          <p className="text-[10px] text-text-tertiary font-bold uppercase tracking-wider">{lesson.duration} mins</p>
                          {lesson.isFree && (
                            <>
                              <span className="w-1 h-1 rounded-full bg-text-tertiary/30"></span>
                              <span className="text-[10px] text-emerald-500 font-bold uppercase tracking-wider">Free Preview</span>
                            </>
                          )}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
};
