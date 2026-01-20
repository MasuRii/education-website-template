import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import React, { useState } from 'react';

import { cn } from '../../../utils/cn';

export interface RatingProps {
  /** The current rating value */
  rating: number;
  /** Maximum possible rating (default: 5) */
  maxRating?: number;
  /** Whether to show the numerical rating text */
  showText?: boolean;
  /** Custom class for the container */
  className?: string;
  /** Custom class for individual stars */
  starClassName?: string;
  /** Size variant of the stars */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  /** Callback when rating is changed (only if not readOnly) */
  onChange?: (rating: number) => void;
  /** Precision of rating selection (default: 1) */
  precision?: 0.5 | 1;
  /** Whether the rating is read-only (default: true) */
  readOnly?: boolean;
}

export const Rating: React.FC<RatingProps> = ({
  rating,
  maxRating = 5,
  showText = false,
  className,
  starClassName,
  size = 'md',
  onChange,
  precision = 1,
  readOnly = true,
}) => {
  const [hoverValue, setHoverValue] = useState<number | null>(null);

  const displayValue = hoverValue !== null ? hoverValue : rating;

  const sizes = {
    xs: 'w-3 h-3',
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
    xl: 'w-8 h-8',
  };

  const starSize = sizes[size];

  const handleMouseMove = (index: number, event: React.MouseEvent) => {
    if (readOnly || !onChange) return;

    if (precision === 0.5) {
      const rect = event.currentTarget.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const isHalf = x < rect.width / 2;
      setHoverValue(index + (isHalf ? 0.5 : 1));
    } else {
      setHoverValue(index + 1);
    }
  };

  const handleClick = (
    index: number,
    event: React.MouseEvent | React.KeyboardEvent
  ) => {
    if (readOnly || !onChange) return;

    let newValue = index + 1;
    if (precision === 0.5 && 'clientX' in event) {
      const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
      const x = event.clientX - rect.left;
      if (x < rect.width / 2) {
        newValue = index + 0.5;
      }
    }
    onChange(newValue);
  };

  const handleKeyDown = (index: number, event: React.KeyboardEvent) => {
    if (readOnly || !onChange) return;

    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleClick(index, event);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      const nextValue = Math.min(maxRating, rating + precision);
      onChange(nextValue);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      const prevValue = Math.max(0, rating - precision);
      onChange(prevValue);
    }
  };

  const handleMouseLeave = () => {
    setHoverValue(null);
  };

  const renderStar = (index: number) => {
    const isFull = displayValue >= index + 1;
    const isHalf = !isFull && displayValue >= index + 0.5;

    return (
      <div
        key={index}
        className={cn(
          'relative outline-none',
          !readOnly &&
            'cursor-pointer transition-transform active:scale-90 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-sm'
        )}
        onMouseMove={(e) => handleMouseMove(index, e)}
        onClick={(e) => handleClick(index, e)}
        onKeyDown={(e) => handleKeyDown(index, e)}
        tabIndex={readOnly ? -1 : 0}
        role={readOnly ? undefined : 'button'}
        aria-label={readOnly ? undefined : `Rate ${index + 1} stars`}
      >
        <Star
          className={cn(
            starSize,
            'text-border-secondary fill-border-secondary transition-colors duration-200',
            starClassName
          )}
        />
        <motion.div
          className="absolute inset-0 overflow-hidden"
          initial={false}
          animate={{
            width: isFull ? '100%' : isHalf ? '50%' : '0%',
          }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        >
          <Star
            className={cn(
              starSize,
              'fill-yellow-400 text-yellow-400',
              starClassName
            )}
          />
        </motion.div>
      </div>
    );
  };

  return (
    <div
      className={cn('flex items-center gap-1', className)}
      onMouseLeave={handleMouseLeave}
    >
      <div className="flex items-center gap-0.5">
        {[...Array(maxRating)].map((_, i) => renderStar(i))}
      </div>
      {showText && (
        <span className="text-sm font-medium text-text-secondary ml-1">
          {displayValue.toFixed(precision === 1 ? 0 : 1)}
        </span>
      )}
    </div>
  );
};

export default Rating;
