import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle,
  Circle,
  FileText,
  HelpCircle,
  PlayCircle,
} from 'lucide-react';
import React from 'react';

import { useProgressStore } from '../../store/useProgressStore';
import { Lesson } from '../../types';
import { cn } from '../../utils';

interface LessonSidebarProps {
  courseId: string;
  lessons: Lesson[];
  currentLessonId?: string;
  isOpen: boolean;
  onSelectLesson: (lessonId: string) => void;
  onClose?: () => void;
}

const LessonSidebar: React.FC<LessonSidebarProps> = ({
  courseId,
  lessons,
  currentLessonId,
  isOpen,
  onSelectLesson,
}) => {
  const { isLessonCompleted, getCourseProgress } = useProgressStore();

  const getLessonIcon = (type: string) => {
    switch (type) {
      case 'video':
        return <PlayCircle size={18} />;
      case 'text':
        return <FileText size={18} />;
      case 'quiz':
        return <HelpCircle size={18} />;
      default:
        return <Circle size={18} />;
    }
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key="lesson-sidebar"
        initial={false}
        animate={{
          x: isOpen ? 0 : '100%',
          transition: { type: 'spring', damping: 25, stiffness: 200 },
        }}
        className={cn(
          'fixed inset-y-0 right-0 z-30 w-80 bg-white border-l shadow-2xl lg:shadow-none lg:relative lg:translate-x-0 lg:z-0'
        )}
      >
        <div className="flex flex-col h-full">
          <div className="p-4 border-b bg-gray-50/50">
            <h3 className="font-bold text-gray-900">Course Content</h3>
            <div className="mt-2 flex items-center justify-between">
              <span className="text-xs text-gray-500 font-medium">
                Progress
              </span>
              <span className="text-xs font-bold text-primary">
                {courseId && `${getCourseProgress(courseId)}%`}
              </span>
            </div>
            <div className="mt-2 h-1.5 w-full bg-gray-200 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${getCourseProgress(courseId)}%` }}
                className="h-full bg-primary"
              />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {lessons.map((lesson, index) => (
              <button
                key={lesson.id}
                onClick={() => onSelectLesson(lesson.id)}
                className={cn(
                  'w-full flex items-start gap-3 p-4 text-left border-b transition-colors hover:bg-gray-50 group relative',
                  currentLessonId === lesson.id ? 'bg-primary/5' : ''
                )}
              >
                {currentLessonId === lesson.id && (
                  <motion.div
                    layoutId="active-lesson-indicator"
                    className="absolute inset-y-0 left-0 w-1 bg-primary"
                  />
                )}
                <div className="mt-1 shrink-0">
                  {isLessonCompleted(courseId, lesson.id) ? (
                    <CheckCircle size={18} className="text-green-500" />
                  ) : (
                    <div
                      className={cn(
                        'transition-colors',
                        currentLessonId === lesson.id
                          ? 'text-primary'
                          : 'text-gray-400'
                      )}
                    >
                      {getLessonIcon(lesson.type)}
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p
                    className={cn(
                      'text-sm font-medium leading-tight transition-colors',
                      currentLessonId === lesson.id
                        ? 'text-primary'
                        : 'text-gray-900',
                      'group-hover:text-primary'
                    )}
                  >
                    {index + 1}. {lesson.title}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-gray-500">
                      {lesson.duration}m
                    </span>
                    <span className="text-xs text-gray-400">•</span>
                    <span className="text-xs text-gray-500 uppercase tracking-wider">
                      {lesson.type}
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default LessonSidebar;
