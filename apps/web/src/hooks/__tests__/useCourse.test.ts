import { renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import * as courseService from '../../services/courseService';
import { useCourse } from '../useCourse';

vi.mock('../../services/courseService', () => ({
  fetchCourseById: vi.fn(),
}));

describe('useCourse', () => {
  const mockCourse = { id: '1', title: 'Test Course' };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should initialize with loading true and null course', () => {
    (courseService.fetchCourseById as any).mockReturnValue(
      new Promise(() => {})
    );
    const { result } = renderHook(() => useCourse('1'));

    expect(result.current.loading).toBe(true);
    expect(result.current.course).toBeNull();
  });

  it('should fetch course successfully', async () => {
    (courseService.fetchCourseById as any).mockResolvedValue(mockCourse);
    const { result } = renderHook(() => useCourse('1'));

    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.course).toEqual(mockCourse);
    expect(result.current.error).toBeNull();
  });

  it('should handle fetch error', async () => {
    const mockError = new Error('Failed to fetch');
    (courseService.fetchCourseById as any).mockRejectedValue(mockError);
    const { result } = renderHook(() => useCourse('1'));

    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.course).toBeNull();
    expect(result.current.error).toBe(mockError);
  });

  it('should handle missing id', () => {
    const { result } = renderHook(() => useCourse(undefined));
    expect(result.current.loading).toBe(false);
    expect(result.current.course).toBeNull();
  });
});
