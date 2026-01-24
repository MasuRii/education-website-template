/**
 * Placeholder image configuration using DiceBear API and local assets.
 */

export const PLACEHOLDER_IMAGES = {
  hero: {
    large: '/src/assets/images/hero/hero-1920.webp',
    medium: '/src/assets/images/hero/hero-1200.webp',
    small: '/src/assets/images/hero/hero-800.webp',
    thumbnail: '/src/assets/images/hero/hero-400.webp',
  },
  courses: {
    1: '/src/assets/images/courses/course-1.webp',
    2: '/src/assets/images/courses/course-2.webp',
    3: '/src/assets/images/courses/course-3.webp',
    4: '/src/assets/images/courses/course-4.webp',
  },
  profiles: {
    faculty: (seed: string) =>
      `https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}`,
    student: (seed: string) =>
      `https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}`,
    fallback: {
      faculty: '/src/assets/images/profiles/faculty/faculty-1.webp',
      student: '/src/assets/images/profiles/students/student-1.webp',
    },
  },
};
