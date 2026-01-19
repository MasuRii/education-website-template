/* eslint-disable react/prop-types */
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  FileText,
  HelpCircle,
  Lock,
  Play,
} from 'lucide-react';
import React, { useState } from 'react';

import { useProgressStore } from '../../store/useProgressStore';
import { Lesson } from '../../types';
import { cn } from '../../utils/cn';
import { Progress } from '../UI';

interface CurriculumListProps {
  courseId?: string;
  lessons: Lesson[];
  activeLessonId?: string;
  onLessonClick?: (lesson: Lesson) => void;
  isLocked?: boolean;
}

interface Section {
  title: string;
  lessons: Lesson[];
}

const CurriculumList: React.FC<CurriculumListProps> = React.memo(
  function CurriculumList({
    courseId,
    lessons,
    activeLessonId,
    onLessonClick,
    isLocked = false,
  }) {
    const isLessonCompleted = useProgressStore((s) => s.isLessonCompleted);
    const sortedLessons = [...lessons].sort((a, b) => a.order - b.order);


  // Group lessons into sections (virtual grouping since data doesn't have sections)
  const groupLessons = (allLessons: Lesson[]): Section[] => {
    if (allLessons.length === 0) return [];

    const sections: Section[] = [];
    const lessonsPerSection =
      allLessons.length > 8 ? 4 : allLessons.length > 4 ? 3 : allLessons.length;

    for (let i = 0; i < allLessons.length; i += lessonsPerSection) {
      const sectionLessons = allLessons.slice(i, i + lessonsPerSection);
      sections.push({
        title: `Section ${sections.length + 1}: ${getSectionTitle(sections.length, sectionLessons[0]?.title || '')}`,
        lessons: sectionLessons,
      });
    }
    return sections;
  };

  const getSectionTitle = (index: number, firstLessonTitle: string) => {
    if (index === 0) return 'Introduction & Fundamentals';
    if (firstLessonTitle?.toLowerCase().includes('advanced') || index > 1)
      return 'Advanced Techniques';
    return 'Core Concepts';
  };

  const sections = groupLessons(sortedLessons);
  const [expandedSections, setExpandedSections] = useState<number[]>([0]); // Expand first section by default

  const toggleSection = (index: number) => {
    setExpandedSections((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'video':
        return <Play className="w-4 h-4" />;
      case 'text':
        return <FileText className="w-4 h-4" />;
      case 'quiz':
        return <HelpCircle className="w-4 h-4" />;
      default:
        return <Play className="w-4 h-4" />;
    }
  };

  if (lessons.length === 0) {
    return (
      <div className="text-center py-12 px-4 border-2 border-dashed border-gray-100 rounded-xl">
        <p className="text-gray-400 text-sm">
          No lessons available for this course yet.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {sections.map((section, sectionIndex) => {
        const isExpanded = expandedSections.includes(sectionIndex);
        const completedInSection = courseId
          ? section.lessons.filter((l) => isLessonCompleted(courseId, l.id))
              .length
          : 0;
        const sectionProgress =
          (completedInSection / section.lessons.length) * 100;
        const totalDuration = section.lessons.reduce(
          (acc, curr) => acc + curr.duration,
          0
        );

        return (
          <div
            key={sectionIndex}
            className="border border-gray-100 rounded-xl overflow-hidden bg-white shadow-sm transition-all hover:border-gray-200"
          >
            {/* Section Header */}
            <button
              onClick={() => toggleSection(sectionIndex)}
              className={cn(
                'w-full flex items-center justify-between p-4 text-left transition-colors',
                isExpanded ? 'bg-gray-50/50' : 'hover:bg-gray-50/30'
              )}
            >
              <div className="flex-1 min-w-0 mr-4">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-bold text-primary-600 uppercase tracking-wider">
                    {section.lessons.length} Lessons • {totalDuration} min
                  </span>
                  {courseId && sectionProgress > 0 && (
                    <span
                      className={cn(
                        'text-[10px] px-1.5 py-0.5 rounded-full font-bold',
                        sectionProgress === 100
                          ? 'bg-green-100 text-green-700'
                          : 'bg-blue-100 text-blue-700'
                      )}
                    >
                      {sectionProgress === 100
                        ? 'Completed'
                        : `${Math.round(sectionProgress)}%`}
                    </span>
                  )}
                </div>
                <h3 className="text-sm font-bold text-gray-900 truncate">
                  {section.title}
                </h3>
              </div>
              <div className="flex items-center gap-3">
                {courseId && (
                  <div className="hidden sm:block w-20">
                    <Progress
                      value={sectionProgress}
                      size="sm"
                      variant={sectionProgress === 100 ? 'success' : 'primary'}
                    />
                  </div>
                )}
                {isExpanded ? (
                  <ChevronUp className="w-5 h-5 text-gray-400" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-400" />
                )}
              </div>
            </button>

            {/* Lessons List */}
            <AnimatePresence initial={false}>
              {isExpanded && (
                <motion.div
                  key="lessons-content"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                >
                  <div className="p-2 pt-0 space-y-1">
                    {section.lessons.map((lesson) => {
                      const isActive = activeLessonId === lesson.id;
                      const isCompleted = courseId
                        ? isLessonCompleted(courseId, lesson.id)
                        : false;

                      return (
                        <button
                          key={lesson.id}
                          onClick={() => !isLocked && onLessonClick?.(lesson)}
                          disabled={isLocked && !isActive}
                          className={cn(
                            'w-full flex items-center justify-between p-3 rounded-lg transition-all text-left group',
                            isActive
                              ? 'bg-primary-50 text-primary-700 ring-1 ring-primary-100'
                              : 'hover:bg-gray-50 text-gray-700',
                            isLocked &&
                              !isActive &&
                              'opacity-60 cursor-not-allowed'
                          )}
                        >
                          <div className="flex items-center gap-3">
                            <div
                              className={cn(
                                'p-2 rounded-full transition-colors flex items-center justify-center',
                                isActive
                                  ? 'bg-primary-100 text-primary-600'
                                  : isCompleted
                                    ? 'bg-green-50 text-green-600'
                                    : 'bg-gray-100 text-gray-500 group-hover:bg-gray-200'
                              )}
                            >
                              {isLocked && !isActive ? (
                                <Lock className="w-3.5 h-3.5" />
                              ) : isCompleted ? (
                                <CheckCircle2 className="w-3.5 h-3.5" />
                              ) : (
                                getIcon(lesson.type)
                              )}
                            </div>
                            <div>
                              <p
                                className={cn(
                                  'text-sm font-medium line-clamp-1',
                                  isCompleted && !isActive && 'text-gray-500'
                                )}
                              >
                                {lesson.title}
                              </p>
                              <div className="flex items-center gap-2">
                                <p className="text-xs text-gray-500">
                                  {lesson.duration} min
                                </p>
                                {lesson.type === 'video' && (
                                  <span className="text-[10px] text-gray-400">
                                    • Video
                                  </span>
                                )}
                                {lesson.type === 'quiz' && (
                                  <span className="text-[10px] text-gray-400">
                                    • Quiz
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            {isActive && (
                              <span className="text-[10px] font-bold uppercase tracking-wider text-primary-700 bg-primary-200/50 px-2 py-0.5 rounded animate-pulse">
                                Playing
                              </span>
                            )}
                            {isCompleted && !isActive && (
                              <CheckCircle2 className="w-4 h-4 text-green-500" />
                            )}
                          </div>
                        </button>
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
  );
});

export default CurriculumList;
