import { beforeEach, describe, expect, it, vi } from 'vitest';

import * as courseService from '../../services/courseService';
import { useCourseStore } from '../useCourseStore';

vi.mock('../../services/courseService', () => ({
  fetchCourses: vi.fn(),
  fetchCourseById: vi.fn(),
}));

describe('useCourseStore', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    // Reset store state
    useCourseStore.setState({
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
      error: null,
    });
  });

  it('should initialize with default state', () => {
    const state = useCourseStore.getState();
    expect(state.courses).toEqual([]);
    expect(state.selectedCourse).toBeNull();
    expect(state.filters).toEqual({
      categoryId: null,
      level: null,
      priceRange: null,
      priceTypes: [],
      rating: null,
    });
    expect(state.searchQuery).toBe('');
    expect(state.isLoading).toBe(false);
    expect(state.error).toBeNull();
  });

  it('should set courses', () => {
    const mockCourses = [{ id: '1', title: 'Test Course' }] as any;
    useCourseStore.getState().setCourses(mockCourses);
    expect(useCourseStore.getState().courses).toEqual(mockCourses);
  });

  it('should set selected course', () => {
    const mockCourse = { id: '1', title: 'Test Course' } as any;
    useCourseStore.getState().setSelectedCourse(mockCourse);
    expect(useCourseStore.getState().selectedCourse).toEqual(mockCourse);
  });

  it('should set filters', () => {
    useCourseStore.getState().setFilters({ categoryId: 'cat1' });
    expect(useCourseStore.getState().filters.categoryId).toBe('cat1');

    useCourseStore.getState().setFilters({ level: 'beginner' as any });
    expect(useCourseStore.getState().filters.level).toBe('beginner');
    expect(useCourseStore.getState().filters.categoryId).toBe('cat1');
  });

  it('should set search query', () => {
    useCourseStore.getState().setSearchQuery('test');
    expect(useCourseStore.getState().searchQuery).toBe('test');
  });

  it('should set loading', () => {
    useCourseStore.getState().setLoading(true);
    expect(useCourseStore.getState().isLoading).toBe(true);
  });

  it('should set error', () => {
    useCourseStore.getState().setError('Error message');
    expect(useCourseStore.getState().error).toBe('Error message');
  });

  describe('loadCourses', () => {
    it('should fetch courses successfully', async () => {
      const mockCourses = [{ id: '1', title: 'Test Course' }] as any;
      vi.mocked(courseService.fetchCourses).mockResolvedValue(mockCourses);

      await useCourseStore.getState().loadCourses();

      expect(useCourseStore.getState().courses).toEqual(mockCourses);
      expect(useCourseStore.getState().isLoading).toBe(false);
      expect(useCourseStore.getState().error).toBeNull();
      expect(courseService.fetchCourses).toHaveBeenCalledTimes(1);
    });

    it('should handle fetch error', async () => {
      vi.mocked(courseService.fetchCourses).mockRejectedValue(
        new Error('Fetch failed')
      );

      await useCourseStore.getState().loadCourses();

      expect(useCourseStore.getState().isLoading).toBe(false);
      expect(useCourseStore.getState().error).toBe('Fetch failed');
    });

    it('should handle non-Error fetch error', async () => {
      vi.mocked(courseService.fetchCourses).mockRejectedValue('String error');

      await useCourseStore.getState().loadCourses();

      expect(useCourseStore.getState().error).toBe('Failed to fetch courses');
    });

    it('should not fetch if already loading', async () => {
      useCourseStore.setState({ isLoading: true });

      await useCourseStore.getState().loadCourses();

      expect(courseService.fetchCourses).not.toHaveBeenCalled();
    });
  });

  describe('loadCourseById', () => {
    it('should fetch course by id successfully', async () => {
      const mockCourse = { id: '1', title: 'Test Course' } as any;
      vi.mocked(courseService.fetchCourseById).mockResolvedValue(mockCourse);

      await useCourseStore.getState().loadCourseById('1');

      expect(useCourseStore.getState().selectedCourse).toEqual(mockCourse);
      expect(useCourseStore.getState().isLoading).toBe(false);
      expect(useCourseStore.getState().error).toBeNull();
      expect(courseService.fetchCourseById).toHaveBeenCalledWith('1');
    });

    it('should handle fetch error', async () => {
      vi.mocked(courseService.fetchCourseById).mockRejectedValue(
        new Error('Fetch failed')
      );

      await useCourseStore.getState().loadCourseById('1');

      expect(useCourseStore.getState().isLoading).toBe(false);
      expect(useCourseStore.getState().error).toBe('Fetch failed');
    });

    it('should handle non-Error fetch error', async () => {
      vi.mocked(courseService.fetchCourseById).mockRejectedValue(
        'String error'
      );

      await useCourseStore.getState().loadCourseById('1');

      expect(useCourseStore.getState().error).toBe('Failed to fetch course');
    });
  });
});
