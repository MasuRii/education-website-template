import { Lesson } from '../types';
import { fetchWithCache } from './api';

/**
 * Fetches all lessons from the static dataset.
 */
export const fetchLessons = async (): Promise<Lesson[]> => {
  return fetchWithCache<Lesson[]>('lessons.json');
};

/**
 * Fetches lessons for a specific course.
 * @param courseId - The UUID of the course.
 */
export const fetchLessonsByCourse = async (
  courseId: string
): Promise<Lesson[]> => {
  const lessons = await fetchLessons();
  return lessons
    .filter((lesson) => lesson.courseId === courseId)
    .sort((a, b) => a.order - b.order);
};

/**
 * Fetches a single lesson by its unique ID.
 * @param id - The UUID of the lesson.
 */
export const fetchLessonById = async (id: string): Promise<Lesson | null> => {
  const lessons = await fetchLessons();
  return lessons.find((lesson) => lesson.id === id) || null;
};

export default {
  fetchLessons,
  fetchLessonsByCourse,
  fetchLessonById,
};
