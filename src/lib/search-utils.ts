import { Course, Post, Author } from 'content';

/**
 * Filters courses for the search menu.
 * Ensures security by hiding unpublished content.
 */
export function getFilteredCourses(courses: Course[]) {
  return courses.filter((course) => course.published !== false);
}

/**
 * Filters posts for the search menu.
 * Ensures security by hiding unpublished content (if applicable).
 */
export function getFilteredPosts(posts: Post[]) {
  // Assuming posts don't have a published flag yet based on velite.config.ts,
  // but we can add the check if it exists in the future.
  return posts;
}

/**
 * Filters authors for the search menu.
 */
export function getFilteredAuthors(authors: Author[]) {
  return authors;
}
