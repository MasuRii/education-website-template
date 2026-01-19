import { useCallback } from 'react';

import { fetchCourseById } from '../services/courseService';
import { Course } from '../types';
import { useFetch } from './useFetch';

/**
 * Custom hook to fetch and manage a single course by ID.
 * Handles loading and error states for the course.
 */
export const useCourse = (id: string | undefined) => {
  const fetchFn = useCallback(() => {
    if (!id) return Promise.resolve(null);
    return fetchCourseById(id);
  }, [id]);

  const {
    data: course,
    loading,
    error,
    refetch,
  } = useFetch<Course | null>(
    fetchFn,
    [id],
    null,
    'Failed to fetch course',
    !id
  );

  return { course, loading, error, refetch };
};
