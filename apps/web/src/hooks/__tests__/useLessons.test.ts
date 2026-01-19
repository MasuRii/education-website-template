import { renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import * as lessonService from '../../services/lessonService';
import { useLessons } from '../useLessons';

vi.mock('../../services/lessonService', () => ({
  fetchLessonsByCourse: vi.fn(),
}));

describe('useLessons', () => {
  const mockLessons = [{ id: 'l1', title: 'Lesson 1' }];

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should initialize with loading true and empty lessons', () => {
    (lessonService.fetchLessonsByCourse as any).mockReturnValue(
      new Promise(() => {})
    );
    const { result } = renderHook(() => useLessons('c1'));

    expect(result.current.loading).toBe(true);
    expect(result.current.lessons).toEqual([]);
  });

  it('should fetch lessons successfully', async () => {
    (lessonService.fetchLessonsByCourse as any).mockResolvedValue(mockLessons);
    const { result } = renderHook(() => useLessons('c1'));

    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.lessons).toEqual(mockLessons);
    expect(result.current.error).toBeNull();
  });

  it('should handle fetch error', async () => {
    const mockError = new Error('Failed to fetch');
    (lessonService.fetchLessonsByCourse as any).mockRejectedValue(mockError);
    const { result } = renderHook(() => useLessons('c1'));

    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.lessons).toEqual([]);
    expect(result.current.error).toBe(mockError);
  });

  it('should handle missing courseId', () => {
    const { result } = renderHook(() => useLessons(undefined));
    expect(result.current.loading).toBe(false);
    expect(result.current.lessons).toEqual([]);
  });
});
