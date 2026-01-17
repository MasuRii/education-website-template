import { CheckCircle, Circle, FileText, HelpCircle, PlayCircle } from 'lucide-react';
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
      case 'video': return <PlayCircle size={18} />;
      case 'text': return <FileText size={18} />;
      case 'quiz': return <HelpCircle size={18} />;
      default: return <Circle size={18} />;
    }
  };

  return (
    <div className={cn(
      'fixed inset-y-0 right-0 z-20 w-80 bg-white border-l transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0 lg:z-0',
      isOpen ? 'translate-x-0' : 'translate-x-full'
    )}>
      <div className="flex flex-col h-full">
        <div className="p-4 border-b">
          <h3 className="font-bold">Course Content</h3>
          <div className="mt-2 text-xs text-gray-500">
            {courseId && `${getCourseProgress(courseId)}% Complete`}
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {lessons.map((lesson, index) => (
            <button
              key={lesson.id}
              onClick={() => onSelectLesson(lesson.id)}
              className={cn(
                'w-full flex items-start gap-3 p-4 text-left border-b transition-colors hover:bg-gray-50',
                currentLessonId === lesson.id ? 'bg-blue-50/50 border-l-4 border-l-primary' : 'border-l-4 border-l-transparent'
              )}
            >
              <div className="mt-1 shrink-0">
                {isLessonCompleted(courseId, lesson.id) ? (
                  <CheckCircle size={18} className="text-green-500" />
                ) : (
                  <div className="text-gray-400">
                    {getLessonIcon(lesson.type)}
                  </div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className={cn(
                  'text-sm font-medium leading-tight',
                  currentLessonId === lesson.id ? 'text-primary' : 'text-gray-900'
                )}>
                  {index + 1}. {lesson.title}
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs text-gray-500">{lesson.duration}m</span>
                  <span className="text-xs text-gray-500 uppercase">{lesson.type}</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LessonSidebar;
