export type LessonType = 'video' | 'text' | 'quiz';

export interface Lesson {
  id: string;
  courseId: string;
  title: string;
  content: string; // HTML text
  videoUrl: string; // YouTube embed URLs
  duration: number; // in minutes
  order: number; // sequence number
  type: LessonType;
  resources?: string[]; // optional
}
