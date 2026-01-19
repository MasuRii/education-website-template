import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface ProgressState {
  // State
  // completedLessons maps courseId to an array of completed lessonIds
  completedLessons: Record<string, string[]>;
  // courseProgress maps courseId to a percentage (0-100)
  courseProgress: Record<string, number>;
  // lastAccessedLesson maps courseId to the last lessonId visited
  lastAccessedLesson: Record<string, string>;

  // Actions
  markLessonComplete: (
    courseId: string,
    lessonId: string,
    totalLessons: number
  ) => void;
  markLessonIncomplete: (
    courseId: string,
    lessonId: string,
    totalLessons: number
  ) => void;
  setLastAccessedLesson: (courseId: string, lessonId: string) => void;
  isLessonCompleted: (courseId: string, lessonId: string) => boolean;
  getCourseProgress: (courseId: string) => number;
  clearProgress: () => void;
}

/**
 * Store for managing student progress through courses and lessons.
 * Tracks completed lessons and overall course completion percentage.
 * Uses persistence middleware to save progress to localStorage.
 */
export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      // Initial State
      completedLessons: {},
      courseProgress: {},
      lastAccessedLesson: {},

      // Actions
      markLessonComplete: (courseId, lessonId, totalLessons) => {
        set((state) => {
          const courseLessons = state.completedLessons[courseId] || [];

          if (courseLessons.includes(lessonId)) return state;

          const newCourseLessons = [...courseLessons, lessonId];
          const newProgress =
            totalLessons > 0
              ? Math.round((newCourseLessons.length / totalLessons) * 100)
              : 0;

          return {
            completedLessons: {
              ...state.completedLessons,
              [courseId]: newCourseLessons,
            },
            courseProgress: {
              ...state.courseProgress,
              [courseId]: newProgress,
            },
          };
        });
      },

      markLessonIncomplete: (courseId, lessonId, totalLessons) => {
        set((state) => {
          const courseLessons = state.completedLessons[courseId] || [];

          if (!courseLessons.includes(lessonId)) return state;

          const newCourseLessons = courseLessons.filter((id) => id !== lessonId);
          const newProgress =
            totalLessons > 0
              ? Math.round((newCourseLessons.length / totalLessons) * 100)
              : 0;

          return {
            completedLessons: {
              ...state.completedLessons,
              [courseId]: newCourseLessons,
            },
            courseProgress: {
              ...state.courseProgress,
              [courseId]: newProgress,
            },
          };
        });
      },

      setLastAccessedLesson: (courseId, lessonId) => {
        set((state) => ({
          lastAccessedLesson: {
            ...state.lastAccessedLesson,
            [courseId]: lessonId,
          },
        }));
      },

      isLessonCompleted: (courseId, lessonId) => {
        const { completedLessons } = get();
        return completedLessons[courseId]?.includes(lessonId) || false;
      },

      getCourseProgress: (courseId) => {
        return get().courseProgress[courseId] || 0;
      },

      clearProgress: () => {
        set({
          completedLessons: {},
          courseProgress: {},
          lastAccessedLesson: {},
        });
      },
    }),
    {
      name: 'education-website-progress-storage',
    }
  )
);

export default useProgressStore;
