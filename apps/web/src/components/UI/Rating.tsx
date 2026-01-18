import { Star } from 'lucide-react';
import React from 'react';

import { cn } from '../../utils/cn';

interface RatingProps {
  rating: number;
  maxRating?: number;
  showText?: boolean;
  className?: string;
  starClassName?: string;
  size?: 'sm' | 'md' | 'lg';
}

const Rating: React.FC<RatingProps> = ({
  rating,
  maxRating = 5,
  showText = false,
  className,
  starClassName,
  size = 'md',
}) => {
  const normalizedRating = Math.max(0, Math.min(rating, maxRating));
  const fullStars = Math.floor(normalizedRating);
  const hasHalfStar = normalizedRating % 1 >= 0.5;
  const emptyStars = Math.max(0, maxRating - fullStars - (hasHalfStar ? 1 : 0));

  const sizes = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
  };

  const starSize = sizes[size];

  return (
    <div className={cn('flex items-center gap-1', className)}>
      <div className="flex items-center">
        {[...Array(fullStars)].map((_, i) => (
          <Star
            key={`full-${i}`}
            className={cn(starSize, 'fill-yellow-400 text-yellow-400', starClassName)}
          />
        ))}
        {hasHalfStar && (
          <div className="relative">
            <Star className={cn(starSize, 'text-gray-300 fill-gray-300', starClassName)} />
            <div className="absolute inset-0 overflow-hidden w-1/2">
              <Star className={cn(starSize, 'fill-yellow-400 text-yellow-400', starClassName)} />
            </div>
          </div>
        )}
        {[...Array(emptyStars)].map((_, i) => (
          <Star
            key={`empty-${i}`}
            className={cn(starSize, 'text-gray-300 fill-gray-300', starClassName)}
          />
        ))}
      </div>
      {showText && (
        <span className="text-sm font-medium text-gray-700 ml-1">
          {rating.toFixed(1)}
        </span>
      )}
    </div>
  );
};

export default Rating;
