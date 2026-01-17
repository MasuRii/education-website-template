import { Category, Course, Instructor, Lesson, Review, Testimonial, User } from '../types';
import api from './api';

/**
 * Cache for storing fetched data to avoid redundant requests.
 */
const cache: Record<string, unknown> = {};

/**
 * Generic function to fetch data from a JSON file.
 * @param filename - The name of the JSON file in the public/data directory.
 * @returns A promise that resolves to the parsed JSON data.
 */
const fetchData = async <T>(filename: string): Promise<T> => {
  if (cache[filename]) {
    return cache[filename] as T;
  }

  const response = await api.get<T>(filename);
  cache[filename] = response.data;
  return response.data;
};

/**
 * Fetches all courses from the static dataset.
 */
export const fetchCourses = () => fetchData<Course[]>('courses.json');

/**
 * Fetches a single course by its unique ID.
 * @param id - The UUID of the course.
 */
export const fetchCourseById = async (id: string): Promise<Course | null> => {
  const courses = await fetchCourses();
  return courses.find((course) => course.id === id) || null;
};

/**
 * Fetches all lessons from the static dataset.
 */
export const fetchLessons = () => fetchData<Lesson[]>('lessons.json');

/**
 * Fetches all lessons associated with a specific course, sorted by order.
 * @param courseId - The UUID of the course.
 */
export const fetchLessonsByCourse = async (courseId: string): Promise<Lesson[]> => {
  const lessons = await fetchLessons();
  return lessons
    .filter((lesson) => lesson.courseId === courseId)
    .sort((a, b) => a.order - b.order);
};

/**
 * Fetches all course categories.
 */
export const fetchCategories = () => fetchData<Category[]>('categories.json');

/**
 * Fetches all instructors.
 */
export const fetchInstructors = () => fetchData<Instructor[]>('instructors.json');

/**
 * Fetches a single instructor by its unique ID.
 * @param id - The UUID of the instructor.
 */
export const fetchInstructorById = async (id: string): Promise<Instructor | null> => {
  const instructors = await fetchInstructors();
  return instructors.find((instructor) => instructor.id === id) || null;
};

/**
 * Fetches all course reviews.
 */
export const fetchReviews = () => fetchData<Review[]>('reviews.json');

/**
 * Fetches all reviews associated with a specific course.
 * @param courseId - The UUID of the course.
 */
export const fetchReviewsByCourse = async (courseId: string): Promise<Review[]> => {
  const reviews = await fetchReviews();
  return reviews.filter((review) => review.courseId === courseId);
};

/**
 * Fetches all student testimonials.
 */
export const fetchTestimonials = () => fetchData<Testimonial[]>('testimonials.json');

/**
 * Fetches all mock users.
 */
export const fetchUsers = () => fetchData<User[]>('users.json');

/**
 * Default export containing all data service functions.
 */
export default {
  fetchCourses,
  fetchCourseById,
  fetchLessons,
  fetchLessonsByCourse,
  fetchCategories,
  fetchInstructors,
  fetchInstructorById,
  fetchReviews,
  fetchReviewsByCourse,
  fetchTestimonials,
  fetchUsers,
};
