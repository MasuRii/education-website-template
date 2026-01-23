import { describe, expect, it } from 'bun:test';

import { withBase } from './paths';

describe('withBase utility', () => {
  const base = '/test-base';

  it('should return unchanged for full URLs', () => {
    expect(withBase('https://example.com')).toBe('https://example.com');
    expect(withBase('http://example.com')).toBe('http://example.com');
    expect(withBase('//example.com')).toBe('//example.com');
  });

  it('should prepend base path to relative paths', () => {
    expect(withBase('/courses', base)).toBe('/test-base/courses');
    expect(withBase('courses', base)).toBe('/test-base/courses');
  });

  it('should not double-prepend base path', () => {
    expect(withBase('/test-base/courses', base)).toBe('/test-base/courses');
    expect(withBase('/test-base', base)).toBe('/test-base');
  });

  it('should not match partial base path', () => {
    // If base is /test, it should still transform /testing
    expect(withBase('/testing', '/test')).toBe('/test/testing');
  });

  it('should handle empty paths', () => {
    expect(withBase('')).toBe('');
  });

  it('should handle root path', () => {
    expect(withBase('/', base)).toBe('/test-base/');
  });
});
