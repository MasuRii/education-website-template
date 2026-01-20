import { create } from 'zustand';

import { fetchCourseById, fetchCourses } from '../services/courseService';
import { Course, CourseLevel } from '../types/course';

export interface CourseFilters {
  categoryId: string | null;
  level: CourseLevel | null;
  priceRange: [number, number] | null;
  priceTypes: string[];
  rating: number | null;
}

interface CourseState {
  // State
  courses: Course[];
  selectedCourse: Course | null;
  filters: CourseFilters;
  searchQuery: string;
  isLoading: boolean;
  initialized: boolean;
  error: string | null;

  // Actions
  setCourses: (courses: Course[]) => void;
  setSelectedCourse: (course: Course | null) => void;
  setFilters: (filters: Partial<CourseFilters>) => void;
  setSearchQuery: (query: string) => void;
  setLoading: (loading: boolean) => void;
  setInitialized: (initialized: boolean) => void;
  setError: (error: string | null) => void;

  // Async Actions
  loadCourses: () => Promise<void>;
  loadCourseById: (id: string) => Promise<void>;
}

/**
 * Store for managing course-related state, including listings, filtering, and selection.
 */
export const useCourseStore = create<CourseState>((set, get) => ({
  // Initial State
  courses: [],
  selectedCourse: null,
  filters: {
    categoryId: null,
    level: null,
    priceRange: null,
    priceTypes: [],
    rating: null,
  },
  searchQuery: '',
  isLoading: false,
  initialized: false,
  error: null,

  // Actions
  setCourses: (courses) => set({ courses }),
  setSelectedCourse: (course) => set({ selectedCourse: course }),
  setFilters: (newFilters) =>
    set((state) => ({
      filters: { ...state.filters, ...newFilters },
    })),
  setSearchQuery: (query) => set({ searchQuery: query }),
  setLoading: (loading) => set({ isLoading: loading }),
  setInitialized: (initialized) => set({ initialized }),
  setError: (error) => set({ error }),

  // Async Actions
  loadCourses: async () => {
    if (get().isLoading) return;

    set({ isLoading: true, error: null });
    try {
      const courses = await fetchCourses();
      set({ courses, isLoading: false, initialized: true });
    } catch (error) {
      set({
        error:
          error instanceof Error ? error.message : 'Failed to fetch courses',
        isLoading: false,
        initialized: true,
      });
    }
  },

  loadCourseById: async (id: string) => {
    if (get().isLoading && get().selectedCourse?.id === id) return;

    set({ isLoading: true, error: null });
    try {
      const course = await fetchCourseById(id);
      set({ selectedCourse: course, isLoading: false });
    } catch (error) {
      set({
        error:
          error instanceof Error ? error.message : 'Failed to fetch course',
        isLoading: false,
      });
    }
  },
}));

export default useCourseStore;
