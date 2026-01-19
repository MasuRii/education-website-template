import { beforeEach, describe, expect, it, vi } from 'vitest';

import * as api from '../api';
import {
  fetchCourseById,
  fetchCourses,
  fetchCoursesByCategory,
  fetchCoursesByInstructor,
} from '../courseService';

vi.mock('../api', () => ({
  fetchWithCache: vi.fn(),
}));

describe('courseService', () => {
  const mockCourses = [
    { id: '1', title: 'Course 1', categoryId: 'cat1', instructorId: 'inst1' },
    { id: '2', title: 'Course 2', categoryId: 'cat1', instructorId: 'inst2' },
    { id: '3', title: 'Course 3', categoryId: 'cat2', instructorId: 'inst1' },
  ];

  beforeEach(() => {
    vi.clearAllMocks();
    (api.fetchWithCache as any).mockResolvedValue(mockCourses);
  });

  it('fetchCourses calls fetchWithCache', async () => {
    const result = await fetchCourses();
    expect(api.fetchWithCache).toHaveBeenCalledWith('courses.json');
    expect(result).toEqual(mockCourses);
  });

  it('fetchCourseById returns correct course', async () => {
    const result1 = await fetchCourseById('1');
    expect(result1).toEqual(mockCourses[0]);

    const result2 = await fetchCourseById('999');
    expect(result2).toBeNull();
  });

  it('fetchCoursesByCategory filters correctly', async () => {
    const result = await fetchCoursesByCategory('cat1');
    expect(result).toHaveLength(2);
    expect(result[0]?.id).toBe('1');
    expect(result[1]?.id).toBe('2');
  });

  it('fetchCoursesByInstructor filters correctly', async () => {
    const result = await fetchCoursesByInstructor('inst1');
    expect(result).toHaveLength(2);
    expect(result[0]?.id).toBe('1');
    expect(result[1]?.id).toBe('3');
  });
});
