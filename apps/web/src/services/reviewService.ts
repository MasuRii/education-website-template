import { Review } from '../types';
import api from './api';

/**
 * Cache for review data.
 */
const cache: Record<string, Review[]> = {};

/**
 * Fetches all reviews from the static dataset.
 */
export const fetchReviews = async (): Promise<Review[]> => {
  if (cache['reviews.json']) {
    return cache['reviews.json'];
  }

  const response = await api.get<Review[]>('reviews.json');
  cache['reviews.json'] = response.data;
  return response.data;
};

/**
 * Fetches reviews for a specific course.
 * @param courseId - The UUID of the course.
 */
export const fetchReviewsByCourse = async (courseId: string): Promise<Review[]> => {
  const reviews = await fetchReviews();
  return reviews.filter((review) => review.courseId === courseId);
};

/**
 * Fetches reviews by a specific user.
 * @param userId - The UUID of the user.
 */
export const fetchReviewsByUser = async (userId: string): Promise<Review[]> => {
  const reviews = await fetchReviews();
  return reviews.filter((review) => review.userId === userId);
};

/**
 * Fetches a single review by its unique ID.
 * @param id - The UUID of the review.
 */
export const fetchReviewById = async (id: string): Promise<Review | null> => {
  const reviews = await fetchReviews();
  return reviews.find((review) => review.id === id) || null;
};

export default {
  fetchReviews,
  fetchReviewsByCourse,
  fetchReviewsByUser,
  fetchReviewById,
};
