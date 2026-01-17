import { Clock, Users } from 'lucide-react';
import React from 'react';
import { Link } from 'react-router-dom';

import { Course } from '../../types';
import { cn } from '../../utils/cn';
import Badge from '../UI/Badge';
import { Card, CardContent, CardFooter } from '../UI/Card';
import Rating from '../UI/Rating';
import ProgressBar from './ProgressBar';

interface CourseCardProps {
  course: Course;
  className?: string;
  horizontal?: boolean;
  progress?: number;
}

const CourseCard: React.FC<CourseCardProps> = ({ course, className, horizontal = false, progress }) => {
  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours === 0) return `${mins}m`;
    if (mins === 0) return `${hours}h`;
    return `${hours}h ${mins}m`;
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price);
  };

  const levelColorMap = {
    beginner: 'success' as const,
    intermediate: 'warning' as const,
    advanced: 'danger' as const,
  };

  if (horizontal) {
    return (
      <Card className={cn('flex overflow-hidden h-48', className)}>
        <Link to={`/courses/${course.id}`} className="relative w-1/3 min-w-[200px] shrink-0">
          <img
            src={course.thumbnail}
            alt={course.title}
            className="h-full w-full object-cover transition-transform hover:scale-105"
            loading="lazy"
          />
          <Badge
            variant={levelColorMap[course.level]}
            className="absolute left-2 top-2 capitalize shadow-sm"
          >
            {course.level}
          </Badge>
        </Link>
        <div className="flex flex-col flex-1">
          <CardContent className="flex-1 p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-primary uppercase tracking-wider">
                {course.tags[0] || 'Course'}
              </span>
              <div className="text-lg font-bold text-gray-900">
                {course.price === 0 ? 'Free' : formatPrice(course.price)}
              </div>
            </div>
            <Link to={`/courses/${course.id}`}>
              <h3 className="line-clamp-2 text-lg font-bold text-gray-900 hover:text-primary transition-colors mb-2">
                {course.title}
              </h3>
            </Link>
            <p className="line-clamp-2 text-sm text-gray-500 mb-4">
              {course.description}
            </p>
            <div className="flex items-center gap-4 text-xs text-gray-500">
              <div className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                <span>{formatDuration(course.duration)}</span>
              </div>
              <div className="flex items-center gap-1">
                <Users className="w-3.5 h-3.5" />
                <span>{course.enrollmentCount.toLocaleString()} students</span>
              </div>
              <Rating rating={course.rating} size="sm" showText />
            </div>
          </CardContent>
          <CardFooter className="p-4 pt-0 border-t border-gray-50 flex justify-end">
            <Link
              to={`/courses/${course.id}`}
              className="text-sm font-semibold text-primary hover:underline"
            >
              View Details
            </Link>
          </CardFooter>
        </div>
      </Card>
    );
  }

  return (
    <Card className={cn('flex flex-col overflow-hidden h-full group', className)}>
      <Link to={`/courses/${course.id}`} className="relative aspect-video overflow-hidden">
        <img
          src={course.thumbnail}
          alt={course.title}
          className="h-full w-full object-cover transition-transform group-hover:scale-105"
          loading="lazy"
        />
        <Badge
          variant={levelColorMap[course.level]}
          className="absolute left-2 top-2 capitalize shadow-sm"
        >
          {course.level}
        </Badge>
      </Link>
      <CardContent className="flex-1 p-4">
        <div className="mb-2">
          <span className="text-[10px] font-bold text-primary uppercase tracking-widest">
            {course.tags[0] || 'Course'}
          </span>
        </div>
        <Link to={`/courses/${course.id}`}>
          <h3 className="line-clamp-2 text-base font-bold text-gray-900 group-hover:text-primary transition-colors mb-2 min-h-[3rem]">
            {course.title}
          </h3>
        </Link>
        <div className="flex items-center gap-2 mb-4">
          <Rating rating={course.rating} size="sm" showText />
          <span className="text-xs text-gray-400">({course.reviewCount.toLocaleString()})</span>
        </div>
        <div className="flex items-center justify-between mt-auto pt-2">
          {progress !== undefined ? (
            <div className="w-full">
              <ProgressBar value={progress} size="sm" showValue className="mb-2" />
              <Link 
                to={`/courses/${course.id}/learn`}
                className="block w-full text-center py-2 text-sm font-semibold text-white bg-primary rounded-lg hover:bg-primary/90 transition-colors"
              >
                Continue Learning
              </Link>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-3 text-xs text-gray-500">
                <div className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{formatDuration(course.duration)}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Users className="w-3.5 h-3.5" />
                  <span>{course.enrollmentCount.toLocaleString()}</span>
                </div>
              </div>
              <div className="text-lg font-bold text-gray-900">
                {course.price === 0 ? 'Free' : formatPrice(course.price)}
              </div>
            </>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default CourseCard;
