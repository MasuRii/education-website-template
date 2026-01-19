import { beforeEach, describe, expect, it, vi } from 'vitest';

import * as api from '../api';
import {
  fetchLessonById,
  fetchLessons,
  fetchLessonsByCourse,
} from '../lessonService';

vi.mock('../api', () => ({
  fetchWithCache: vi.fn(),
}));

describe('lessonService', () => {
  const mockLessons = [
    { id: 'l1', courseId: 'c1', order: 2 },
    { id: 'l2', courseId: 'c1', order: 1 },
    { id: 'l3', courseId: 'c2', order: 1 },
  ];

  beforeEach(() => {
    vi.clearAllMocks();
    (api.fetchWithCache as any).mockResolvedValue(mockLessons);
  });

  it('fetchLessons calls fetchWithCache', async () => {
    const result = await fetchLessons();
    expect(api.fetchWithCache).toHaveBeenCalledWith('lessons.json');
    expect(result).toEqual(mockLessons);
  });

  it('fetchLessonsByCourse filters and sorts correctly', async () => {
    const result = await fetchLessonsByCourse('c1');
    expect(result).toHaveLength(2);
    expect(result[0]?.id).toBe('l2'); // order 1
    expect(result[1]?.id).toBe('l1'); // order 2
  });

  it('fetchLessonById returns correct lesson', async () => {
    const result1 = await fetchLessonById('l1');
    expect(result1).toEqual(mockLessons[0]);

    const result2 = await fetchLessonById('l999');
    expect(result2).toBeNull();
  });
});
