import { beforeEach, describe, expect, it } from 'vitest';

import { useProgressStore } from '../useProgressStore';

describe('useProgressStore', () => {
  const courseId = 'course-123';
  const lessonId1 = 'lesson-1';
  const lessonId2 = 'lesson-2';
  const totalLessons = 10;

  beforeEach(() => {
    // Reset store state
    useProgressStore.getState().clearProgress();
  });

  it('should initialize with empty state', () => {
    const state = useProgressStore.getState();
    expect(state.completedLessons).toEqual({});
    expect(state.courseProgress).toEqual({});
    expect(state.lastAccessedLesson).toEqual({});
  });

  describe('markLessonComplete', () => {
    it('should mark a lesson as complete and update progress', () => {
      useProgressStore
        .getState()
        .markLessonComplete(courseId, lessonId1, totalLessons);

      const state = useProgressStore.getState();
      expect(state.completedLessons[courseId]).toContain(lessonId1);
      expect(state.courseProgress[courseId]).toBe(10); // 1/10 * 100
    });

    it('should not add the same lesson twice', () => {
      useProgressStore
        .getState()
        .markLessonComplete(courseId, lessonId1, totalLessons);
      useProgressStore
        .getState()
        .markLessonComplete(courseId, lessonId1, totalLessons);

      const state = useProgressStore.getState();
      expect(state.completedLessons[courseId]).toHaveLength(1);
      expect(state.courseProgress[courseId]).toBe(10);
    });

    it('should update progress correctly for multiple lessons', () => {
      useProgressStore
        .getState()
        .markLessonComplete(courseId, lessonId1, totalLessons);
      useProgressStore
        .getState()
        .markLessonComplete(courseId, lessonId2, totalLessons);

      const state = useProgressStore.getState();
      expect(state.completedLessons[courseId]).toHaveLength(2);
      expect(state.courseProgress[courseId]).toBe(20); // 2/10 * 100
    });

    it('should handle zero total lessons gracefully', () => {
      useProgressStore.getState().markLessonComplete(courseId, lessonId1, 0);

      const state = useProgressStore.getState();
      expect(state.courseProgress[courseId]).toBe(0);
    });
  });

  describe('markLessonIncomplete', () => {
    it('should mark a lesson as incomplete and update progress', () => {
      // First complete two lessons
      useProgressStore
        .getState()
        .markLessonComplete(courseId, lessonId1, totalLessons);
      useProgressStore
        .getState()
        .markLessonComplete(courseId, lessonId2, totalLessons);

      // Now mark one as incomplete
      useProgressStore
        .getState()
        .markLessonIncomplete(courseId, lessonId1, totalLessons);

      const state = useProgressStore.getState();
      expect(state.completedLessons[courseId]).not.toContain(lessonId1);
      expect(state.completedLessons[courseId]).toContain(lessonId2);
      expect(state.courseProgress[courseId]).toBe(10); // 1/10 * 100
    });

    it('should do nothing if the lesson was not completed', () => {
      useProgressStore
        .getState()
        .markLessonIncomplete(courseId, lessonId1, totalLessons);

      const state = useProgressStore.getState();
      expect(state.completedLessons[courseId]).toBeUndefined();
    });
  });

  describe('setLastAccessedLesson', () => {
    it('should update the last accessed lesson for a course', () => {
      useProgressStore.getState().setLastAccessedLesson(courseId, lessonId1);

      const state = useProgressStore.getState();
      expect(state.lastAccessedLesson[courseId]).toBe(lessonId1);
    });
  });

  describe('isLessonCompleted', () => {
    it('should return true if lesson is completed', () => {
      useProgressStore
        .getState()
        .markLessonComplete(courseId, lessonId1, totalLessons);
      expect(
        useProgressStore.getState().isLessonCompleted(courseId, lessonId1)
      ).toBe(true);
    });

    it('should return false if lesson is not completed', () => {
      expect(
        useProgressStore.getState().isLessonCompleted(courseId, lessonId1)
      ).toBe(false);
    });

    it('should return false if course has no progress', () => {
      expect(
        useProgressStore.getState().isLessonCompleted('other-course', lessonId1)
      ).toBe(false);
    });
  });

  describe('getCourseProgress', () => {
    it('should return the progress percentage for a course', () => {
      useProgressStore
        .getState()
        .markLessonComplete(courseId, lessonId1, totalLessons);
      expect(useProgressStore.getState().getCourseProgress(courseId)).toBe(10);
    });

    it('should return 0 if no progress for a course', () => {
      expect(
        useProgressStore.getState().getCourseProgress('other-course')
      ).toBe(0);
    });
  });

  describe('clearProgress', () => {
    it('should reset all progress state', () => {
      useProgressStore
        .getState()
        .markLessonComplete(courseId, lessonId1, totalLessons);
      useProgressStore.getState().setLastAccessedLesson(courseId, lessonId1);

      useProgressStore.getState().clearProgress();

      const state = useProgressStore.getState();
      expect(state.completedLessons).toEqual({});
      expect(state.courseProgress).toEqual({});
      expect(state.lastAccessedLesson).toEqual({});
    });
  });
});
