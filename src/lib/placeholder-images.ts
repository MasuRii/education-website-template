/**
 * Placeholder image configuration using DiceBear API and local assets.
 */

export const PLACEHOLDER_IMAGES = {
  hero: {
    home: '/images/hero-home.jpg',
    about: '/images/hero-about.jpg',
  },
  courses: {
    default: '/images/courses/course-cs101.jpg',
  },
  profiles: {
    faculty: (seed: string) =>
      `https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}`,
    student: (seed: string) =>
      `https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}`,
    fallback: {
      faculty: '/images/faculty/faculty-1.jpg',
      student: '/images/faculty/faculty-2.jpg',
    },
  },
};
