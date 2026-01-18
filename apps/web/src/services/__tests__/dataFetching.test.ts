import { beforeEach, describe, expect, it, vi } from 'vitest';

import * as api from '../api';
import dataService from '../dataService';

vi.mock('../api', () => ({
  fetchWithCache: vi.fn(),
  default: {
    get: vi.fn(),
    interceptors: {
      response: { use: vi.fn() },
    },
  },
}));

describe('dataService', () => {
  const mockFetchWithCache = api.fetchWithCache as any;

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('fetchCourses calls fetchWithCache with courses.json', async () => {
    const mockData = [{ id: '1', title: 'Course 1' }];
    mockFetchWithCache.mockResolvedValueOnce(mockData);

    const result = await dataService.fetchCourses();

    expect(mockFetchWithCache).toHaveBeenCalledWith('courses.json');
    expect(result).toEqual(mockData);
  });

  it('fetchCourseById returns correct course or null', async () => {
    const mockCourses = [
      { id: '1', title: 'Course 1' },
      { id: '2', title: 'Course 2' },
    ];
    mockFetchWithCache.mockResolvedValue(mockCourses);

    const result1 = await dataService.fetchCourseById('1');
    expect(result1).toEqual(mockCourses[0]);

    const result2 = await dataService.fetchCourseById('3');
    expect(result2).toBeNull();
  });

  it('fetchLessonsByCourse returns sorted lessons for the course', async () => {
    const mockLessons = [
      { id: 'l1', courseId: 'c1', order: 2 },
      { id: 'l2', courseId: 'c1', order: 1 },
      { id: 'l3', courseId: 'c2', order: 1 },
    ];
    mockFetchWithCache.mockResolvedValueOnce(mockLessons);

    const result = await dataService.fetchLessonsByCourse('c1');

    expect(mockFetchWithCache).toHaveBeenCalledWith('lessons.json');
    expect(result).toHaveLength(2);
    expect(result[0]?.id).toBe('l2'); // order 1
    expect(result[1]?.id).toBe('l1'); // order 2
  });

  it('fetchCategories calls fetchWithCache with categories.json', async () => {
    const mockData = [{ id: 'cat1', name: 'Cat 1' }];
    mockFetchWithCache.mockResolvedValueOnce(mockData);

    const result = await dataService.fetchCategories();

    expect(mockFetchWithCache).toHaveBeenCalledWith('categories.json');
    expect(result).toEqual(mockData);
  });

  it('fetchInstructors calls fetchWithCache with instructors.json', async () => {
    const mockData = [{ id: 'i1', name: 'Instructor 1' }];
    mockFetchWithCache.mockResolvedValueOnce(mockData);

    const result = await dataService.fetchInstructors();

    expect(mockFetchWithCache).toHaveBeenCalledWith('instructors.json');
    expect(result).toEqual(mockData);
  });

  it('fetchInstructorById returns correct instructor or null', async () => {
    const mockInstructors = [
      { id: 'i1', name: 'Instructor 1' },
      { id: 'i2', name: 'Instructor 2' },
    ];
    mockFetchWithCache.mockResolvedValue(mockInstructors);

    const result1 = await dataService.fetchInstructorById('i1');
    expect(result1).toEqual(mockInstructors[0]);

    const result2 = await dataService.fetchInstructorById('i3');
    expect(result2).toBeNull();
  });

  it('fetchReviewsByCourse returns reviews for the course', async () => {
    const mockReviews = [
      { id: 'r1', courseId: 'c1' },
      { id: 'r2', courseId: 'c2' },
    ];
    mockFetchWithCache.mockResolvedValueOnce(mockReviews);

    const result = await dataService.fetchReviewsByCourse('c1');

    expect(mockFetchWithCache).toHaveBeenCalledWith('reviews.json');
    expect(result).toHaveLength(1);
    expect(result[0]?.id).toBe('r1');
  });

  it('fetchTestimonials calls fetchWithCache with testimonials.json', async () => {
    const mockData = [{ id: 't1', quote: 'Great!' }];
    mockFetchWithCache.mockResolvedValueOnce(mockData);

    const result = await dataService.fetchTestimonials();

    expect(mockFetchWithCache).toHaveBeenCalledWith('testimonials.json');
    expect(result).toEqual(mockData);
  });

  it('fetchUsers calls fetchWithCache with users.json', async () => {
    const mockData = [{ id: 'u1', name: 'User 1' }];
    mockFetchWithCache.mockResolvedValueOnce(mockData);

    const result = await dataService.fetchUsers();

    expect(mockFetchWithCache).toHaveBeenCalledWith('users.json');
    expect(result).toEqual(mockData);
  });
});
