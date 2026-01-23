import type {
  Category,
  Course,
  Instructor,
  Lesson,
  Review,
  Testimonial,
  User,
} from '../types';

/**
 * Cache for storing in-flight and completed requests to avoid redundant network calls.
 */
const requestCache = new Map<string, Promise<unknown>>();

/**
 * Helper to recursively transform absolute asset paths to include the base path.
 */
export const transformPaths = <T>(data: T, overrideBase?: string): T => {
  const base = (overrideBase ?? import.meta.env?.BASE_URL ?? '').replace(/\/$/, '');
  if (!base || base === '/') return data;

  const transform = (obj: unknown): unknown => {
    if (typeof obj === 'string') {
      // Return unchanged if it's a full URL
      if (obj.startsWith('http') || obj.startsWith('//')) return obj;
      
      // Return unchanged if it already starts with the base path
      // We check for base + '/' to ensure we don't match partial paths
      if (base && (obj === base || obj.startsWith(`${base}/`))) {
        return obj;
      }
      
      if (obj.startsWith('/assets/')) {
        return `${base}${obj}`;
      }
    }
    if (Array.isArray(obj)) {
      return obj.map(transform);
    }
    if (obj !== null && typeof obj === 'object') {
      const newObj: Record<string, unknown> = {};
      const objAsRecord = obj as Record<string, unknown>;
      for (const key in objAsRecord) {
        if (Object.prototype.hasOwnProperty.call(objAsRecord, key)) {
          newObj[key] = transform(objAsRecord[key]);
        }
      }
      return newObj;
    }
    return obj;
  };

  return transform(data) as T;
};

/**
 * Generic function to fetch data from a JSON file.
 * Handles both server-side (build time) and client-side fetching.
 * 
 * @param filename - The name of the JSON file in the public/data directory.
 * @returns A promise that resolves to the parsed JSON data.
 */
export const fetchData = async <T>(filename: string): Promise<T> => {
  if (requestCache.has(filename)) {
    return requestCache.get(filename) as Promise<T>;
  }

  const promise = (async (): Promise<T> => {
    // Simulate network delay in development mode on client side
    if (import.meta.env.DEV && typeof window !== 'undefined') {
      await new Promise((resolve) => setTimeout(resolve, 300));
    }

    try {
      let data: T;
      if (import.meta.env?.SSR || typeof window === 'undefined' || (typeof process !== 'undefined' && process.env.NODE_ENV === 'test')) {
        // During build or SSR, we can use the filesystem
        // We need to handle the path correctly depending on where the script is running
        // In Astro, publicDir is usually 'public' relative to the project root
        const fs = await import('node:fs/promises');
        const path = await import('node:path');
        
        // Try multiple potential paths to be robust (monorepo vs single app)
        const possiblePaths = [
          path.join(process.cwd(), 'public', 'data', filename),
          path.join(process.cwd(), 'apps', 'astro-web', 'public', 'data', filename),
        ];

        let content = '';
        let found = false;
        for (const filePath of possiblePaths) {
          try {
            content = await fs.readFile(filePath, 'utf-8');
            found = true;
            break;
          } catch {
            continue;
          }
        }
        
        if (!found) {
          throw new Error(`Could not find data file: ${filename} in any of ${possiblePaths.join(', ')}`);
        }
        
        data = JSON.parse(content);
      } else {
        // On the client, use fetch
        const baseUrl = (import.meta.env?.BASE_URL || '/').replace(/\/$/, '');
        const response = await fetch(`${baseUrl}/data/${filename}`);
        
        if (!response.ok) {
          throw new Error(`Failed to fetch ${filename}: ${response.statusText}`);
        }
        
        data = await response.json();
      }

      return transformPaths(data);
    } catch (error) {
      console.error(`Error fetching data from ${filename}:`, error);
      throw error;
    }
  })();

  requestCache.set(filename, promise);
  
  // Clear cache on failure
  promise.catch(() => {
    requestCache.delete(filename);
  });

  return promise;
};


/**
 * Fetches all courses from the static dataset.
 */
export const fetchCourses = () => fetchData<Course[]>('courses.json');

/**
 * Fetches a single course by its unique ID.
 */
export const fetchCourseById = async (id: string): Promise<Course | null> => {
  const courses = await fetchCourses();
  return courses.find((course) => course.id === id) || null;
};

/**
 * Fetches all lessons from the static dataset.
 */
export const fetchLessons = () => fetchData<Lesson[]>('lessons.json');

/**
 * Fetches all lessons associated with a specific course, sorted by order.
 */
export const fetchLessonsByCourse = async (courseId: string): Promise<Lesson[]> => {
  const lessons = await fetchLessons();
  return lessons
    .filter((lesson) => lesson.courseId === courseId)
    .sort((a, b) => a.order - b.order);
};

/**
 * Fetches all course categories.
 */
export const fetchCategories = () => fetchData<Category[]>('categories.json');

/**
 * Fetches all instructors.
 */
export const fetchInstructors = () => fetchData<Instructor[]>('instructors.json');

/**
 * Fetches a single instructor by its unique ID.
 */
export const fetchInstructorById = async (id: string): Promise<Instructor | null> => {
  const instructors = await fetchInstructors();
  return instructors.find((instructor) => instructor.id === id) || null;
};

/**
 * Fetches all course reviews.
 */
export const fetchReviews = () => fetchData<Review[]>('reviews.json');

/**
 * Fetches all reviews associated with a specific course.
 */
export const fetchReviewsByCourse = async (courseId: string): Promise<Review[]> => {
  const reviews = await fetchReviews();
  return reviews.filter((review) => review.courseId === courseId);
};

/**
 * Fetches all student testimonials.
 */
export const fetchTestimonials = () => fetchData<Testimonial[]>('testimonials.json');

/**
 * Fetches all mock users.
 */
export const fetchUsers = () => fetchData<User[]>('users.json');

/**
 * Fetches a single user by its unique ID.
 */
export const fetchUserById = async (id: string): Promise<User | null> => {
  const users = await fetchUsers();
  return users.find((user) => user.id === id) || null;
};

export default {
  fetchData,
  fetchCourses,
  fetchCourseById,
  fetchLessons,
  fetchLessonsByCourse,
  fetchCategories,
  fetchInstructors,
  fetchInstructorById,
  fetchReviews,
  fetchReviewsByCourse,
  fetchTestimonials,
  fetchUsers,
  fetchUserById,
};
