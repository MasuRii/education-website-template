export interface Course {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  price: number;
  level: 'beginner' | 'intermediate' | 'advanced';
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

export interface Instructor {
  id: string;
  name: string;
  avatar: string;
  bio: string;
  expertise: string[];
  socialLinks: {
    linkedin?: string;
    twitter?: string;
    youtube?: string;
    github?: string;
  };
  courseCount: number;
  studentCount: number;
  rating: number;
  joinedAt: string;
}

export interface Lesson {
  id: string;
  courseId: string;
  title: string;
  description: string;
  videoUrl?: string;
  duration: number; // in minutes
  order: number;
  isFree?: boolean;
  section?: string;
  type?: 'video' | 'text' | 'quiz' | 'assignment';
}

export interface User {
  id: string;
  email: string;
  name: string;
  avatar: string;
  role: 'student' | 'instructor' | 'admin';
  enrolledCourses: string[];
  completedCourses: string[];
  wishlist: string[];
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  icon: string;
  courseCount: number;
}

export interface Review {
  id: string;
  courseId: string;
  userId: string;
  userName: string;
  userAvatar: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  quote: string;
  rating: number;
}
