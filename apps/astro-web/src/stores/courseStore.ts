import { atom, map } from 'nanostores';

import type { Course, CourseLevel } from '../types/course';

export interface CourseFilters {
  categoryId: string | null;
  level: CourseLevel | null;
  priceRange: [number, number] | null;
  priceTypes: string[];
  rating: number | null;
}

export const courses = atom<Course[]>([]);
export const selectedCourse = atom<Course | null>(null);
export const filters = map<CourseFilters>({
  categoryId: null,
  level: null,
  priceRange: null,
  priceTypes: [],
  rating: null,
});
export const searchQuery = atom<string>('');
export const isLoading = atom<boolean>(false);
export const initialized = atom<boolean>(false);
export const error = atom<string | null>(null);

export const setFilters = (newFilters: Partial<CourseFilters>) => {
  filters.set({ ...filters.get(), ...newFilters });
};

export const setSearchQuery = (query: string) => {
  searchQuery.set(query);
};
