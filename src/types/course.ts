import { Instructor } from './instructor';

export interface Module {
  id: string;
  title: string;
  description?: string;
  duration?: string;
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  description: string;
  longDescription?: string;
  price: number;
  image: string;
  category: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  instructorId: string;
  instructor?: Instructor;
  modules: Module[];
  duration: string;
  rating?: number;
  enrolledCount?: number;
}
