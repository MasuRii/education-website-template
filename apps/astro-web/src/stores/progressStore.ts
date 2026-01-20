import { persistentAtom } from '@nanostores/persistent';

export interface ProgressData {
  completedLessons: Record<string, string[]>;
  courseProgress: Record<string, number>;
  lastAccessedLesson: Record<string, string>;
}

export const progress = persistentAtom<ProgressData>('progress-data', {
  completedLessons: {},
  courseProgress: {},
  lastAccessedLesson: {},
}, {
  encode: JSON.stringify,
  decode: JSON.parse,
});

export const markLessonComplete = (courseId: string, lessonId: string, totalLessons: number) => {
  const currentProgress = progress.get();
  const courseLessons = currentProgress.completedLessons[courseId] || [];
  
  if (courseLessons.includes(lessonId)) return;
  
  const newCourseLessons = [...courseLessons, lessonId];
  const newProgressValue = totalLessons > 0 ? Math.round((newCourseLessons.length / totalLessons) * 100) : 0;
  
  progress.set({
    ...currentProgress,
    completedLessons: {
      ...currentProgress.completedLessons,
      [courseId]: newCourseLessons
    },
    courseProgress: {
      ...currentProgress.courseProgress,
      [courseId]: newProgressValue
    }
  });
};

export const markLessonIncomplete = (courseId: string, lessonId: string, totalLessons: number) => {
  const currentProgress = progress.get();
  const courseLessons = currentProgress.completedLessons[courseId] || [];
  
  if (!courseLessons.includes(lessonId)) return;
  
  const newCourseLessons = courseLessons.filter(id => id !== lessonId);
  const newProgressValue = totalLessons > 0 ? Math.round((newCourseLessons.length / totalLessons) * 100) : 0;
  
  progress.set({
    ...currentProgress,
    completedLessons: {
      ...currentProgress.completedLessons,
      [courseId]: newCourseLessons
    },
    courseProgress: {
      ...currentProgress.courseProgress,
      [courseId]: newProgressValue
    }
  });
};

export const setLastAccessedLesson = (courseId: string, lessonId: string) => {
  const currentProgress = progress.get();
  progress.set({
    ...currentProgress,
    lastAccessedLesson: {
      ...currentProgress.lastAccessedLesson,
      [courseId]: lessonId
    }
  });
};

export const clearProgress = () => {
  progress.set({
    completedLessons: {},
    courseProgress: {},
    lastAccessedLesson: {},
  });
};
