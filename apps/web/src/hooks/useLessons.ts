import { useCallback } from 'react';

import { fetchLessonsByCourse } from '../services/lessonService';
import { Lesson } from '../types';
import { useFetch } from './useFetch';

/**
 * Custom hook to fetch and manage lessons for a specific course.
 * Handles loading and error states for the lesson list.
 */
export const useLessons = (courseId: string | undefined) => {
  const fetchFn = useCallback(() => {
    if (!courseId) return Promise.resolve([]);
    return fetchLessonsByCourse(courseId);
  }, [courseId]);

  const {
    data: lessons,
    loading,
    error,
    refetch,
  } = useFetch<Lesson[]>(
    fetchFn,
    [courseId],
    [],
    'Failed to fetch lessons',
    !courseId
  );

  return {
    lessons: lessons || [],
    loading,
    error,
    refetch,
  };
};
