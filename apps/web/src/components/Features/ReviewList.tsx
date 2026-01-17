import { ThumbsUp } from 'lucide-react';
import React from 'react';

import { Review, User } from '../../types';
import { Rating } from '../UI';

interface ReviewListProps {
  /**
   * Array of reviews to display.
   */
  reviews: Review[];
  /**
   * Optional array of users to map userId to user details (name, avatar).
   */
  users?: User[];
}

/**
 * ReviewList component displays a list of course reviews with ratings,
 * comments, and user information.
 */
const ReviewList: React.FC<ReviewListProps> = ({ reviews, users }) => {
  /**
   * Helper function to find user details for a given userId.
   */
  const getUser = (userId: string) => {
    return users?.find((u) => u.id === userId);
  };

  if (reviews.length === 0) {
    return (
      <div className="text-center py-8 bg-gray-50 rounded-lg border border-dashed border-gray-300">
        <p className="text-gray-500">No reviews yet for this course.</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {reviews.map((review) => {
        const user = getUser(review.userId);
        return (
          <div
            key={review.id}
            className="flex flex-col sm:flex-row items-start gap-4 pb-8 border-b border-gray-100 last:border-0"
          >
            {/* User Avatar */}
            <div className="flex-shrink-0">
              <div className="w-12 h-12 rounded-full bg-primary-100 flex items-center justify-center overflow-hidden border border-primary-50">
                {user?.avatar ? (
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                ) : (
                  <span className="text-lg font-bold text-primary-700">
                    {user?.name?.[0] || review.userId?.[0] || 'U'}
                  </span>
                )}
              </div>
            </div>

            {/* Review Content */}
            <div className="flex-1 min-w-0">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                <h4 className="font-bold text-gray-900 truncate">
                  {user?.name || 'Anonymous User'}
                </h4>
                <span className="text-xs text-gray-500">
                  {new Date(review.createdAt).toLocaleDateString(undefined, {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </span>
              </div>

              <Rating rating={review.rating} size="sm" className="mb-3" />

              <p className="text-gray-700 leading-relaxed mb-4 text-sm sm:text-base">
                {review.comment}
              </p>

              <div className="flex items-center gap-6 text-xs font-medium text-gray-500">
                <button className="flex items-center gap-1.5 hover:text-primary-600 transition-colors group">
                  <ThumbsUp className="w-4 h-4 group-hover:fill-primary-50" />
                  <span>Helpful ({review.helpful})</span>
                </button>
                <button className="hover:text-red-600 transition-colors">Report</button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ReviewList;
