/* eslint-disable react/prop-types */
/* eslint-disable react/prop-types */
import { motion, useReducedMotion } from 'framer-motion';
import { Clock, ShoppingCart, Users } from 'lucide-react';
import React from 'react';
import { Link } from 'react-router-dom';

import { useToast } from '../../context/ToastContext';
import { useCartStore } from '../../store';
import { Course } from '../../types';
import { cn } from '../../utils/cn';
import Badge from '../UI/Badge';
import Button from '../UI/Button';
import { CardContent, CardFooter, HoverCard } from '../UI/Card';
import Rating from '../UI/Rating';
import ProgressBar from './ProgressBar';

interface CourseCardProps {
  course: Course;
  className?: string;
  horizontal?: boolean;
  progress?: number;
}

const CourseCard: React.FC<CourseCardProps> = React.memo(
  function CourseCard({ course, className, horizontal = false, progress }) {
    const shouldReduceMotion = useReducedMotion();
    const { addToast } = useToast();
    const addToCart = useCartStore((s) => s.addToCart);
    const isInCart = useCartStore((s) => s.isInCart);

    const inCart = isInCart(course.id);


  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!inCart) {
      addToCart(course);
      addToast(`${course.title} added to cart!`, 'success');
    }
  };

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
      <HoverCard
        className={cn('flex overflow-hidden h-48', className)}
        hoverScale={1.01}
      >
        <Link
          to={`/courses/${course.id}`}
          className="relative w-1/3 min-w-[200px] shrink-0 overflow-hidden"
        >
          {course.thumbnail ? (
            <motion.img
              src={course.thumbnail}
              alt={course.title}
              className="h-full w-full object-cover"
              whileHover={shouldReduceMotion ? {} : { scale: 1.1 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              loading="lazy"
            />
          ) : (
            <div className="h-full w-full bg-surface-secondary flex items-center justify-center">
              <span className="text-text-tertiary text-xs">No image</span>
            </div>
          )}
          <Badge

            variant={levelColorMap[course.level]}
            className="absolute left-2 top-2 capitalize shadow-sm"
          >
            {course.level}
          </Badge>
          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <Button
              variant="primary"
              size="sm"
              className="rounded-full w-10 h-10 p-0 shadow-lg"
              onClick={handleAddToCart}
              disabled={inCart}
            >
              <ShoppingCart
                size={18}
                className={inCart ? 'text-white/50' : 'text-white'}
              />
            </Button>
          </div>
        </Link>
        <div className="flex flex-col flex-1">
          <CardContent className="flex-1 p-4 flex flex-col">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-brand-primary uppercase tracking-wider">
                {course.tags[0] || 'Course'}
              </span>
              <div className="text-lg font-bold text-text-primary">
                {course.price === 0 ? 'Free' : formatPrice(course.price)}
              </div>
            </div>
            <Link to={`/courses/${course.id}`}>
              <h3 className="line-clamp-2 text-lg font-bold text-text-primary hover:text-brand-primary transition-colors mb-2">
                {course.title}
              </h3>
            </Link>
            <p className="line-clamp-2 text-sm text-text-tertiary mb-4">
              {course.description}
            </p>
            <div className="flex items-center gap-4 text-xs text-text-tertiary mt-auto">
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
              className="text-sm font-semibold text-brand-primary hover:underline"
            >
              View Details
            </Link>
          </CardFooter>
        </div>
      </HoverCard>
    );
  }

  return (
    <HoverCard
      className={cn('flex flex-col overflow-hidden h-full group', className)}
      hoverScale={1.02}
    >
      <Link
        to={`/courses/${course.id}`}
        className="relative aspect-video overflow-hidden"
      >
        {course.thumbnail ? (
          <motion.img
            src={course.thumbnail}
            alt={course.title}
            className="h-full w-full object-cover"
            whileHover={shouldReduceMotion ? {} : { scale: 1.1 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            loading="lazy"
          />
        ) : (
          <div className="h-full w-full bg-surface-secondary flex items-center justify-center">
            <span className="text-text-tertiary text-xs">No image</span>
          </div>
        )}
        <Badge

          variant={levelColorMap[course.level]}
          className="absolute left-2 top-2 capitalize shadow-sm"
        >
          {course.level}
        </Badge>
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <Button
            variant="primary"
            size="sm"
            className="rounded-full w-10 h-10 p-0 shadow-lg"
            onClick={handleAddToCart}
            disabled={inCart}
          >
            <ShoppingCart
              size={18}
              className={inCart ? 'text-white/50' : 'text-white'}
            />
          </Button>
        </div>
      </Link>
      <CardContent className="flex-1 p-4 flex flex-col">
        <div className="mb-2">
          <span className="text-[10px] font-bold text-brand-primary uppercase tracking-widest">
            {course.tags[0] || 'Course'}
          </span>
        </div>
        <Link to={`/courses/${course.id}`}>
          <h3 className="line-clamp-2 text-base font-bold text-text-primary group-hover:text-brand-primary transition-colors mb-2 min-h-[3rem]">
            {course.title}
          </h3>
        </Link>
        <div className="flex items-center gap-2 mb-4">
          <Rating rating={course.rating} size="sm" showText />
          <span className="text-xs text-text-tertiary">
            ({course.reviewCount.toLocaleString()})
          </span>
        </div>
        <div className="flex items-center justify-between mt-auto pt-2">
          {progress !== undefined ? (
            <div className="w-full">
              <ProgressBar
                value={progress}
                size="sm"
                showValue
                className="mb-2"
              />
              <Link
                to={`/courses/${course.id}/learn`}
                className="block w-full text-center py-2 text-sm font-semibold text-white bg-brand-primary rounded-lg hover:bg-brand-primary/90 transition-colors"
              >
                Continue Learning
              </Link>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-3 text-xs text-text-tertiary">
                <div className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{formatDuration(course.duration)}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Users className="w-3.5 h-3.5" />
                  <span>{course.enrollmentCount.toLocaleString()}</span>
                </div>
              </div>
              <div className="text-lg font-bold text-text-primary">
                {course.price === 0 ? 'Free' : formatPrice(course.price)}
              </div>
            </>
          )}
        </div>
      </CardContent>
    </HoverCard>
  );
});

export default CourseCard;
