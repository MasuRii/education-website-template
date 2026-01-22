import React from 'react';

import type { Category,Course, Instructor } from '../../types';
import { Avatar } from './Avatar';
import { Badge } from './Badge';
import { Card, CardContent, CardFooter } from './Card';
import { ProgressBar } from './ProgressBar';

interface CourseCardProps {
  course: Course;
  instructor?: Instructor;
  category?: Category;
  progress?: number;
  variant?: 'default' | 'horizontal' | 'compact';
  showProgress?: boolean;
  className?: string;
  onClick?: () => void;
}

export const CourseCard: React.FC<CourseCardProps> = ({
  course,
  instructor,
  category,
  progress,
  variant = 'default',
  showProgress = false,
  className = '',
  onClick
}) => {
  const isHorizontal = variant === 'horizontal';
  const isCompact = variant === 'compact';
  const [imageError, setImageError] = React.useState(false);

  const fallbackImage = 'data:image/svg+xml;charset=UTF-8,%3Csvg%20width%3D%22800%22%20height%3D%22400%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20800%20400%22%20preserveAspectRatio%3D%22none%22%3E%3Cdefs%3E%3Cstyle%20type%3D%22text%2Fcss%22%3E%23holder_1607a7ad441%20text%20%7B%20fill%3A%23AAAAAA%3Bfont-weight%3Abold%3Bfont-family%3AArial%2C%20Helvetica%2C%20Open%20Sans%2C%20sans-serif%2C%20monospace%3Bfont-size%3A40pt%20%7D%20%3C%2Fstyle%3E%3C%2Fdefs%3E%3Cg%20id%3D%22holder_1607a7ad441%22%3E%3Crect%20width%3D%22800%22%20height%3D%22400%22%20fill%3D%22%23EEEEEE%22%3E%3C%2Frect%3E%3Cg%3E%3Ctext%20x%3D%22240%22%20y%3D%22220%22%3EImage%20Not%20Found%3C%2Ftext%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E';

  const cardContent = (
    <div className={`flex ${isHorizontal ? 'flex-col sm:flex-row' : 'flex-col'} h-full group`}>
      {/* Thumbnail Container */}
      <div className={`relative overflow-hidden ${isHorizontal ? 'w-full sm:w-48 shrink-0 h-40 sm:h-auto' : 'aspect-video w-full'}`}>
        <img 
          src={imageError ? fallbackImage : course.thumbnail} 
          alt={course.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          onError={() => setImageError(true)}
        />
        
        {/* Category Badge overlay */}
        {category && (
          <Badge 
            variant="secondary" 
            className="absolute top-3 left-3 bg-surface-primary/90 backdrop-blur-md shadow-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
          >
            {category.name}
          </Badge>
        )}

        {/* Level Badge overlay */}
        <div className="absolute top-3 right-3 z-10">
          <Badge 
            variant={course.level === 'beginner' ? 'primary' : course.level === 'intermediate' ? 'secondary' : 'outline'} 
            className="capitalize shadow-sm"
          >
            {course.level}
          </Badge>
        </div>

        {/* Progress Overlay */}
        {showProgress && progress !== undefined && progress > 0 && (
          <div className="absolute inset-0 bg-brand-primary/20 flex items-center justify-center backdrop-blur-[2px] z-20">
            <div className="bg-surface-primary/95 p-3 rounded-2xl shadow-xl border border-brand-primary/10 flex flex-col items-center gap-1">
              <span className="text-sm font-bold text-brand-primary">{progress}%</span>
              <span className="text-[10px] uppercase tracking-wider font-bold text-text-secondary">Progress</span>
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-col flex-grow">
        <CardContent className={`p-4 ${isCompact ? 'pb-2' : ''}`}>
          {/* Rating Section */}
          {!isCompact && (
            <div className="flex items-center gap-1 mb-2">
              <div className="flex items-center text-brand-secondary">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                <span className="text-xs font-bold ml-1">{course.rating.toFixed(1)}</span>
              </div>
              <span className="text-[10px] text-text-tertiary">({course.reviewCount.toLocaleString()})</span>
            </div>
          )}

          <h3 className={`font-bold text-text-primary mb-2 line-clamp-2 group-hover:text-brand-primary transition-colors ${isCompact ? 'text-sm' : 'text-base'}`}>
            {course.title}
          </h3>

          {!isCompact && (
            <p className="text-xs text-text-secondary line-clamp-2 mb-4 leading-relaxed">
              {course.description}
            </p>
          )}

          {/* Instructor & Meta */}
          <div className="flex items-center justify-between mt-auto">
            <div className="flex items-center gap-2">
              <Avatar src={instructor?.avatar} alt={instructor?.name} size={isCompact ? 'sm' : 'sm'} />
              <span className={`text-text-secondary ${isCompact ? 'text-[10px]' : 'text-xs'}`}>{instructor?.name}</span>
            </div>
            
            {showProgress && progress !== undefined && !isHorizontal && (
              <span className="text-[10px] font-bold text-brand-primary">{progress === 100 ? 'Completed' : 'In Progress'}</span>
            )}
          </div>

          {showProgress && progress !== undefined && (
            <div className="mt-3">
              <ProgressBar value={progress} size="sm" variant={progress === 100 ? 'success' : 'primary'} />
            </div>
          )}
        </CardContent>

        {!showProgress && (
          <CardFooter className={`px-4 pb-4 pt-0 flex justify-between items-center ${isCompact ? 'hidden' : ''}`}>
            <div className="flex flex-col">
              <span className="text-lg font-bold text-text-primary">
                ${course.price}
              </span>
              <span className="text-[10px] text-text-tertiary">Lifetime Access</span>
            </div>
            
            <button 
              className="px-4 py-2 bg-brand-primary/10 text-brand-primary hover:bg-brand-primary hover:text-white rounded-lg text-xs font-bold transition-all duration-300"
              onClick={(e) => {
                if (onClick) {
                   // Let the card click handler handle it if provided
                } else {
                  e.preventDefault();
                  e.stopPropagation();
                  window.dispatchEvent(new CustomEvent('demo-trigger'));
                }
              }}
            >
              View Course
            </button>
          </CardFooter>
        )}
      </div>
    </div>
  );

  return (
    <Card 
      variant="default" 
      hover 
      className={`h-full cursor-pointer overflow-hidden ${className}`}
      onClick={onClick}
      aria-label={`Course: ${course.title} by ${instructor?.name}. Price: $${course.price}. Rating: ${course.rating.toFixed(1)} stars.`}
    >
      {cardContent}
    </Card>
  );
};
