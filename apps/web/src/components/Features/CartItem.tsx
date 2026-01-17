import { Trash2 } from 'lucide-react';
import React from 'react';
import { Link } from 'react-router-dom';

import { Course } from '../../types';
import { cn } from '../../utils/cn';
import { Button } from '../UI';

interface CartItemProps {
  /**
   * The course to display in the cart item.
   */
  course: Course;
  /**
   * Callback function called when the remove button is clicked.
   */
  onRemove: (courseId: string) => void;
  /**
   * Optional additional class names for the container.
   */
  className?: string;
}

/**
 * CartItem component displays a single course in the shopping cart
 * with its thumbnail, title, price, and a remove action.
 */
const CartItem: React.FC<CartItemProps> = ({ course, onRemove, className }) => {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price);
  };

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours === 0) return `${mins}m`;
    if (mins === 0) return `${hours}h`;
    return `${hours}h ${mins}m`;
  };

  return (
    <div className={cn('flex items-center gap-4 py-4 border-b border-gray-100 last:border-0', className)}>
      {/* Course Thumbnail */}
      <Link to={`/courses/${course.id}`} className="shrink-0 w-24 h-16 sm:w-32 sm:h-20 overflow-hidden rounded-lg bg-gray-100">
        <img
          src={course.thumbnail}
          alt={course.title}
          className="w-full h-full object-cover hover:scale-105 transition-transform"
          loading="lazy"
        />
      </Link>
      
      {/* Course Details */}
      <div className="flex-1 min-w-0">
        <Link to={`/courses/${course.id}`}>
          <h4 className="font-bold text-gray-900 hover:text-primary transition-colors line-clamp-1 sm:line-clamp-2">
            {course.title}
          </h4>
        </Link>
        <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-500">
          <span className="capitalize">{course.level}</span>
          <span>{formatDuration(course.duration)}</span>
        </div>
      </div>

      {/* Price and Actions */}
      <div className="flex flex-col items-end gap-2 shrink-0">
        <div className="font-bold text-gray-900">
          {course.price === 0 ? 'Free' : formatPrice(course.price)}
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onRemove(course.id)}
          className="text-gray-400 hover:text-red-600 hover:bg-red-50 p-1 h-auto"
          title="Remove from cart"
        >
          <Trash2 className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
};

export default CartItem;
