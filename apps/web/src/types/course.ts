export type CourseLevel = 'beginner' | 'intermediate' | 'advanced';

export interface Course {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  price: number;
  level: CourseLevel;
  duration: number; // in minutes
  instructorId: string;
  categoryId: string;
  rating: number;
  reviewCount: number;
  enrollmentCount: number;
  isPublished: boolean;
  createdAt: string;
  tags: string[];
  skills: string[];
}
