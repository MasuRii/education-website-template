import { fetchCourses } from '../services/courseService';
import { Course } from '../types';
import { useFetch } from './useFetch';

/**
 * Custom hook to fetch and manage the list of courses.
 * Handles loading and error states for the course list.
 */
export const useCourses = () => {
  const {
    data: courses,
    loading,
    error,
    refetch,
  } = useFetch<Course[]>(fetchCourses, [], null, 'Failed to fetch courses');

  return {
    courses: courses || [],
    loading,
    error,
    refetch,
  };
};
