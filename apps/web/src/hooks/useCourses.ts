import { useEffect, useState } from 'react';

import { fetchCourses } from '../services/courseService';
import { Course } from '../types';

/**
 * Custom hook to fetch and manage the list of courses.
 * Handles loading and error states for the course list.
 */
export const useCourses = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let isMounted = true;

    const getCourses = async () => {
      try {
        setLoading(true);
        const data = await fetchCourses();
        if (isMounted) {
          setCourses(data);
          setError(null);
        }
      } catch (err) {
        if (isMounted) {
          setError(err instanceof Error ? err : new Error('Failed to fetch courses'));
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    getCourses();

    return () => {
      isMounted = false;
    };
  }, []);

  return { courses, loading, error };
};
