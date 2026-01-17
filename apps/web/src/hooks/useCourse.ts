import { useEffect, useState } from 'react';

import { fetchCourseById } from '../services/courseService';
import { Course } from '../types';

/**
 * Custom hook to fetch and manage a single course by ID.
 * Handles loading and error states for the course.
 */
export const useCourse = (id: string | undefined) => {
  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      return;
    }

    let isMounted = true;

    const getCourse = async () => {
      try {
        setLoading(true);
        const data = await fetchCourseById(id);
        if (isMounted) {
          setCourse(data);
          setError(null);
        }
      } catch (err) {
        if (isMounted) {
          setError(err instanceof Error ? err : new Error('Failed to fetch course'));
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    getCourse();

    return () => {
      isMounted = false;
    };
  }, [id]);

  return { course, loading, error };
};
