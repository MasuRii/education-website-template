import { Course } from '../types';
import api from './api';

/**
 * Cache for course data.
 */
const cache: Record<string, Course[]> = {};

/**
 * Fetches all courses from the static dataset.
 */
export const fetchCourses = async (): Promise<Course[]> => {
  if (cache['courses.json']) {
    return cache['courses.json'];
  }

  const response = await api.get<Course[]>('courses.json');
  cache['courses.json'] = response.data;
  return response.data;
};

/**
 * Fetches a single course by its unique ID.
 * @param id - The UUID of the course.
 */
export const fetchCourseById = async (id: string): Promise<Course | null> => {
  const courses = await fetchCourses();
  return courses.find((course) => course.id === id) || null;
};

/**
 * Fetches courses by category.
 * @param categoryId - The UUID of the category.
 */
export const fetchCoursesByCategory = async (categoryId: string): Promise<Course[]> => {
  const courses = await fetchCourses();
  return courses.filter((course) => course.categoryId === categoryId);
};

/**
 * Fetches courses by instructor.
 * @param instructorId - The UUID of the instructor.
 */
export const fetchCoursesByInstructor = async (instructorId: string): Promise<Course[]> => {
  const courses = await fetchCourses();
  return courses.filter((course) => course.instructorId === instructorId);
};

export default {
  fetchCourses,
  fetchCourseById,
  fetchCoursesByCategory,
  fetchCoursesByInstructor,
};
