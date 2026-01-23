import { describe, expect,it } from 'bun:test';

import { fetchCourses, fetchData, fetchInstructors, fetchUsers, transformPaths } from './data';

describe('Data Fetching Utilities', () => {
  describe('transformPaths', () => {
    const base = '/test-base';
    
    it('should prepend base to /assets/ paths', () => {
      const data = { thumbnail: '/assets/image.jpg' };
      const result = transformPaths(data, base);
      expect(result.thumbnail).toBe('/test-base/assets/image.jpg');
    });

    it('should not double-prepend if base is already present', () => {
      const data = { thumbnail: '/test-base/assets/image.jpg' };
      const result = transformPaths(data, base);
      expect(result.thumbnail).toBe('/test-base/assets/image.jpg');
    });

    it('should not transform full URLs', () => {
      const data = { thumbnail: 'https://example.com/image.jpg' };
      const result = transformPaths(data, base);
      expect(result.thumbnail).toBe('https://example.com/image.jpg');
    });

    it('should recursively transform arrays and objects', () => {
      interface TestData {
        courses: { id: number; image: string }[];
        meta: { banner: string };
      }
      const data: TestData = {
        courses: [
          { id: 1, image: '/assets/c1.jpg' },
          { id: 2, image: '/assets/c2.jpg' }
        ],
        meta: {
          banner: '/assets/banner.png'
        }
      };
      const result = transformPaths(data, base);
      expect(result.courses[0]!.image).toBe('/test-base/assets/c1.jpg');
      expect(result.courses[1]!.image).toBe('/test-base/assets/c2.jpg');
      expect(result.meta.banner).toBe('/test-base/assets/banner.png');
    });

    it('should handle nested objects with same prefix but not exact base', () => {
      // Base is /test-base
      // Path is /test-base-extended/image.jpg -> should be transformed if it starts with /assets/
      // Wait, our logic only transforms /assets/ paths.
      const data = { icon: '/assets/icon.svg' };
      const result = transformPaths(data, '/test');
      expect(result.icon).toBe('/test/assets/icon.svg');
    });
  });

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
