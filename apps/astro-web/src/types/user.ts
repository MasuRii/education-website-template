export type UserRole = 'student' | 'instructor' | 'admin';

export interface User {
  id: string;
  email: string;
  name: string;
  avatar: string;
  role: UserRole;
  enrolledCourses: string[];
  completedCourses: string[];
  wishlist: string[];
  createdAt: string;
}

export interface SocialLinks {
  linkedin?: string;
  twitter?: string;
  youtube?: string;
}

export interface Instructor {
  id: string;
  name: string;
  avatar: string;
  bio: string;
  expertise: string[];
  socialLinks: SocialLinks;
  courseCount: number;
  studentCount: number;
  rating: number;
  joinedAt: string;
}
