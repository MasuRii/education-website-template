import { FileText, HelpCircle, Lock, Play } from 'lucide-react';
import React from 'react';

import { Lesson } from '../../types';
import { cn } from '../../utils/cn';

interface CurriculumListProps {
  lessons: Lesson[];
  activeLessonId?: string;
  onLessonClick?: (lesson: Lesson) => void;
  isLocked?: boolean;
}

const CurriculumList: React.FC<CurriculumListProps> = ({
  lessons,
  activeLessonId,
  onLessonClick,
  isLocked = false,
}) => {
  const sortedLessons = [...lessons].sort((a, b) => a.order - b.order);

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

  return (
    <div className="space-y-1">
      {sortedLessons.map((lesson) => {
        const isActive = activeLessonId === lesson.id;

        return (
          <button
            key={lesson.id}
            onClick={() => !isLocked && onLessonClick?.(lesson)}
            disabled={isLocked && !isActive}
            className={cn(
              'w-full flex items-center justify-between p-3 rounded-lg transition-colors text-left group',
              isActive
                ? 'bg-primary-50 text-primary-700 border border-primary-100'
                : 'hover:bg-gray-50 text-gray-700',
              isLocked && !isActive && 'opacity-60 cursor-not-allowed'
            )}
          >
            <div className="flex items-center gap-3">
              <div
                className={cn(
                  'p-2 rounded-full transition-colors',
                  isActive
                    ? 'bg-primary-100 text-primary-600'
                    : 'bg-gray-100 text-gray-500 group-hover:bg-gray-200'
                )}
              >
                {isLocked && !isActive ? <Lock className="w-4 h-4" /> : getIcon(lesson.type)}
              </div>
              <div>
                <p className="text-sm font-medium line-clamp-1">{lesson.title}</p>
                <p className="text-xs text-gray-500">{lesson.duration} min</p>
              </div>
            </div>
            {isActive && (
              <span className="text-[10px] font-bold uppercase tracking-wider text-primary-700 bg-primary-200/50 px-2 py-0.5 rounded">
                Playing
              </span>
            )}
          </button>
        );
      })}
      {lessons.length === 0 && (
        <div className="text-center py-12 px-4 border-2 border-dashed border-gray-100 rounded-xl">
          <p className="text-gray-400 text-sm">No lessons available for this course yet.</p>
        </div>
      )}
    </div>
  );
};

export default CurriculumList;
