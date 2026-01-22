import { describe, expect,it } from 'bun:test';

import { fetchCourses, fetchData, fetchInstructors, fetchUsers } from './data';

describe('Data Fetching Utilities', () => {
  it('should fetch courses successfully', async () => {
    const courses = await fetchCourses();
    expect(Array.isArray(courses)).toBe(true);
    expect(courses.length).toBeGreaterThan(0);
    expect(courses[0]).toHaveProperty('title');
  });

  it('should fetch instructors successfully', async () => {
    const instructors = await fetchInstructors();
    expect(Array.isArray(instructors)).toBe(true);
    expect(instructors.length).toBeGreaterThan(0);
    expect(instructors[0]).toHaveProperty('name');
  });

  it('should fetch users successfully', async () => {
    const users = await fetchUsers();
    expect(Array.isArray(users)).toBe(true);
    expect(users.length).toBeGreaterThan(0);
    expect(users[0]).toHaveProperty('email');
  });

  it('should use cache for subsequent calls', async () => {
    // This is hard to test without spying on internal state or network,
    // but we can verify it returns the same object if we want.
    const courses1 = await fetchCourses();
    const courses2 = await fetchCourses();
    expect(courses1).toBe(courses2); // Same reference due to promise caching
  });

  it('should throw error when data file is not found', async () => {
    // We expect it to throw an error for a non-existent file
    try {
      await fetchData('non-existent.json');
      expect(true).toBe(false); // Should not reach here
    } catch (error: any) {
      expect(error.message).toContain('Could not find data file');
    }
  });
});
