import { useEffect, useState } from 'react';

import { fetchLessonsByCourse } from '../services/lessonService';
import { Lesson } from '../types';

/**
 * Custom hook to fetch and manage lessons for a specific course.
 * Handles loading and error states for the lesson list.
 */
export const useLessons = (courseId: string | undefined) => {
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!courseId) {
      setLoading(false);
      return;
    }

    let isMounted = true;

    const getLessons = async () => {
      try {
        setLoading(true);
        const data = await fetchLessonsByCourse(courseId);
        if (isMounted) {
          setLessons(data);
          setError(null);
        }
      } catch (err) {
        if (isMounted) {
          setError(err instanceof Error ? err : new Error('Failed to fetch lessons'));
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    getLessons();

    return () => {
      isMounted = false;
    };
  }, [courseId]);

  return { lessons, loading, error };
};
