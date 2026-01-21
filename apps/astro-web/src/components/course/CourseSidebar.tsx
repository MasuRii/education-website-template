import { useStore } from '@nanostores/react';
import { AnimatePresence, motion } from 'framer-motion';
import { 
  CheckCircle2, 
  ChevronDown, 
  Circle, 
  FileText, 
  GripVertical, 
  HelpCircle, 
  Menu, 
  PlayCircle, 
  X 
} from 'lucide-react';
import React, { useMemo, useState } from 'react';

import { progress } from '../../stores/progressStore';
import type { Lesson } from '../../types';
import { cn } from '../../utils/cn';

interface CourseSidebarProps {
  courseId: string;
  courseTitle: string;
  lessons: Lesson[];
  currentLessonId?: string;
  onLessonSelect?: (lessonId: string) => void;
  isInstructorMode?: boolean;
  className?: string;
}

interface Section {
  title: string;
  lessons: Lesson[];
}

export const CourseSidebar: React.FC<CourseSidebarProps> = ({
  courseId,
  courseTitle,
  lessons,
  currentLessonId,
  onLessonSelect,
  isInstructorMode = false,
  className
}) => {
  const { completedLessons } = useStore(progress);
  const courseCompletedLessons = completedLessons[courseId] || [];
  const [isOpen, setIsOpen] = useState(false);

  const sections = useMemo(() => {
    const grouped: Section[] = [];
    let currentSection: Section | null = null;

    lessons.sort((a, b) => a.order - b.order).forEach((lesson, index) => {
      const sectionName = lesson.section || `Module ${Math.floor(index / 5) + 1}`;
      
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

  const getSectionId = (title: string) => `section-${title.replace(/\s+/g, '-').toLowerCase()}`;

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

  const SidebarContent = (
    <div className="flex flex-col h-full bg-surface-primary border-r border-border-subtle shadow-lg overflow-hidden">
      {/* Sidebar Header */}
      <div className="p-6 border-b border-border-subtle bg-surface-secondary/10">
        <h2 className="text-sm font-bold text-text-tertiary uppercase tracking-[0.2em] mb-2">Course Content</h2>
        <h3 className="font-bold text-text-primary line-clamp-2 leading-tight">{courseTitle}</h3>
        <div className="mt-4 bg-surface-secondary/40 h-1.5 rounded-full overflow-hidden">
          <div 
            className="h-full bg-brand-primary transition-all duration-500" 
            style={{ width: `${lessons.length > 0 ? (courseCompletedLessons.length / lessons.length) * 100 : 0}%` }}
          />
        </div>
        <p className="text-[10px] font-bold text-text-tertiary mt-2 uppercase tracking-wider">
          {courseCompletedLessons.length} of {lessons.length} lessons complete
        </p>
      </div>

      {/* Navigation List */}
      <div className="flex-1 overflow-y-auto custom-scrollbar p-4 flex flex-col gap-2">
        {sections.map((section) => (
          <div key={section.title} className="flex flex-col">
            <button
              onClick={() => toggleSection(section.title)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  toggleSection(section.title);
                }
              }}
              className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-surface-secondary/30 transition-colors text-left group outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/50"
              aria-expanded={expandedSections[section.title]}
              aria-controls={getSectionId(section.title)}
            >
              <div className="flex items-center gap-3">
                <div className={cn('transition-transform duration-300', expandedSections[section.title] && 'rotate-180')}>
                  <ChevronDown className="w-4 h-4 text-text-tertiary" />
                </div>
                <span className="text-sm font-bold text-text-primary group-hover:text-brand-primary transition-colors">
                  {section.title}
                </span>
              </div>
              <span className="text-[10px] font-bold text-text-tertiary bg-surface-secondary px-2 py-0.5 rounded-full">
                {section.lessons.length}
              </span>
            </button>

            <AnimatePresence initial={false}>
              {expandedSections[section.title] && (
                <motion.div
                  id={getSectionId(section.title)}
                  role="region"
                  aria-label={`${section.title} lessons`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <div className="flex flex-col mt-1 ml-4 border-l-2 border-border-subtle">
                    {section.lessons.map((lesson) => (
                      <div key={lesson.id} className="relative group">
                        {isInstructorMode && (
                          <div className="absolute left-[-20px] top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 cursor-grab active:cursor-grabbing p-1 transition-opacity">
                            <GripVertical className="w-3 h-3 text-text-tertiary" />
                          </div>
                        )}
                        <button
                          onClick={() => {
                            onLessonSelect?.(lesson.id);
                            if (window.innerWidth < 1024) setIsOpen(false);
                          }}
                          className={cn(
                            'w-full flex items-center gap-3 p-3 rounded-lg hover:bg-surface-secondary/50 transition-all text-left group/btn mb-1',
                            currentLessonId === lesson.id && 'bg-brand-primary/10 text-brand-primary font-semibold border-r-4 border-brand-primary rounded-r-none'
                          )}
                        >
                          <div className={cn(
                            'shrink-0',
                            currentLessonId === lesson.id ? 'text-brand-primary' : 'text-text-tertiary group-hover/btn:text-brand-primary'
                          )}>
                            {getLessonIcon(lesson)}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className={cn(
                              'text-xs transition-colors',
                              currentLessonId === lesson.id ? 'text-brand-primary font-bold' : 'text-text-secondary group-hover/btn:text-text-primary'
                            )}>
                              {lesson.title}
                            </p>
                          </div>
                        </button>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>

      {/* Instructor Mode Toggle (Mock) */}
      {isInstructorMode && (
        <div className="p-4 bg-brand-primary/5 border-t border-brand-primary/10">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-bold text-brand-primary uppercase tracking-widest">Instructor View</span>
            <div className="w-8 h-4 bg-brand-primary rounded-full relative">
              <div className="absolute right-0.5 top-0.5 w-3 h-3 bg-white rounded-full shadow-sm" />
            </div>
          </div>
          <button className="w-full py-2 text-[10px] font-bold text-white bg-brand-primary rounded-lg uppercase tracking-widest hover:bg-brand-secondary transition-colors">
            Save Reorder
          </button>
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Mobile Toggle Button */}
      <button 
        onClick={() => setIsOpen(true)}
        className="lg:hidden fixed bottom-6 right-6 z-40 bg-brand-primary text-white p-4 rounded-full shadow-xl hover:scale-110 active:scale-95 transition-all"
        aria-label="Toggle Course Content"
      >
        <Menu className="w-6 h-6" />
      </button>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 lg:hidden"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 bottom-0 w-[280px] z-[60] lg:hidden"
            >
              <button 
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-[-48px] bg-white dark:bg-surface-primary p-2 rounded-lg shadow-lg z-[70]"
              >
                <X className="w-6 h-6 text-text-primary" />
              </button>
              {SidebarContent}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Desktop Persistent Sidebar */}
      <div className={cn('hidden lg:block w-[320px] h-[calc(100vh-80px)] sticky top-20', className)}>
        {SidebarContent}
      </div>
    </>
  );
};
