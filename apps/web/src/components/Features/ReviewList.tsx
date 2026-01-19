/* eslint-disable react/prop-types */
import { AnimatePresence, motion } from 'framer-motion';
import { ThumbsUp } from 'lucide-react';
import React, { useState } from 'react';

import { slideUp, StaggerContainer } from '../../animations';
import { staggerItem } from '../../theme/animations';
import { Review, User } from '../../types';
import { Avatar, Button, EmptyState, GeneralIllustration, Rating } from '../UI';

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
const ReviewList: React.FC<ReviewListProps> = React.memo(
  function ReviewList({ reviews, users }) {
    const [visibleCount, setVisibleCount] = useState(5);


  /**
   * Helper function to find user details for a given userId.
   */
  const getUser = (userId: string) => {
    return users?.find((u) => u.id === userId);
  };

  const displayedReviews = reviews.slice(0, visibleCount);
  const hasMore = reviews.length > visibleCount;

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 5);
  };

  if (reviews.length === 0) {
    return (
      <EmptyState
        title="No reviews yet"
        description="Be the first to share your thoughts about this course."
        illustration={<GeneralIllustration />}
      />
    );
  }

  return (
    <div className="space-y-6">
      <StaggerContainer className="space-y-6">
        <AnimatePresence mode="popLayout">
          {displayedReviews.map((review) => {
            const user = getUser(review.userId);
            return (
              <motion.div
                key={review.id}
                variants={staggerItem}
                layout
                className="flex flex-col sm:flex-row items-start gap-4 pb-8 border-b border-neutral-100 last:border-0"
              >
                {/* User Avatar */}
                <div className="flex-shrink-0">
                  <Avatar
                    src={user?.avatar}
                    alt={user?.name || 'User'}
                    initials={user?.name?.[0] || review.userId?.[0] || 'U'}
                    size="lg"
                    className="border border-neutral-100"
                  />
                </div>

                {/* Review Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                    <h4 className="font-bold text-neutral-900 truncate">
                      {user?.name || 'Anonymous User'}
                    </h4>
                    <span className="text-xs text-neutral-500">
                      {new Date(review.createdAt).toLocaleDateString(
                        undefined,
                        {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        }
                      )}
                    </span>
                  </div>

                  <Rating rating={review.rating} size="sm" className="mb-3" />

                  <p className="text-neutral-600 leading-relaxed mb-4 text-sm sm:text-base">
                    {review.comment}
                  </p>

                  <div className="flex items-center gap-6 text-xs font-medium text-neutral-500">
                    <button className="flex items-center gap-1.5 hover:text-brand-primary transition-colors group">
                      <ThumbsUp className="w-4 h-4 group-hover:fill-brand-50" />
                      <span>Helpful ({review.helpful})</span>
                    </button>
                    <button className="hover:text-error transition-colors">
                      Report
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </StaggerContainer>

      {hasMore && (
        <motion.div
          variants={slideUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          style={{ overflowAnchor: 'none' }}
          className="flex justify-center pt-4"
        >
          <Button
            variant="outline"
            size="md"
            onClick={handleLoadMore}
            className="min-w-[160px]"
          >
            Load More Reviews
          </Button>
        </motion.div>
      )}
    </div>
  );
});

export default ReviewList;
