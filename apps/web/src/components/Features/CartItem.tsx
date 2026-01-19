/* eslint-disable react/prop-types */
import { motion } from 'framer-motion';
import { Trash2 } from 'lucide-react';
import React from 'react';
import { Link } from 'react-router-dom';

import { slideUp } from '../../animations/variants';
import { Course } from '../../types';
import { cn } from '../../utils/cn';
import { Badge, Button } from '../UI';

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
const CartItem: React.FC<CartItemProps> = React.memo(
  function CartItem({ course, onRemove, className }) {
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
    <motion.div
      variants={slideUp}
      layout
      initial="hidden"
      animate="visible"
      exit={{ opacity: 0, x: -20 }}
      className={cn(
        'flex items-center gap-4 py-4 border-b border-gray-100 last:border-0',
        className
      )}
    >
      {/* Course Thumbnail */}
      <Link
        to={`/courses/${course.id}`}
        className="shrink-0 w-24 h-16 sm:w-32 sm:h-20 overflow-hidden rounded-lg bg-gray-100 group"
      >
        <motion.img
          src={course.thumbnail}
          alt={course.title}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.3 }}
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
        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500">
          <Badge
            variant="secondary"
            size="sm"
            className="capitalize px-1.5 py-0"
          >
            {course.level}
          </Badge>
          <span className="flex items-center gap-1">
            <span className="w-1 h-1 rounded-full bg-gray-300" />
            {formatDuration(course.duration)}
          </span>
        </div>
      </div>

      {/* Price and Actions */}
      <div className="flex flex-col items-end gap-2 shrink-0">
        <div className="font-bold text-gray-900 text-sm sm:text-base">
          {course.price === 0 ? 'Free' : formatPrice(course.price)}
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onRemove(course.id)}
          className="text-gray-400 hover:text-red-600 hover:bg-red-50 p-1.5 h-auto transition-colors"
          title="Remove from cart"
        >
          <Trash2 className="w-4 h-4" />
        </Button>
      </div>
    </motion.div>
  );
});

export default CartItem;
