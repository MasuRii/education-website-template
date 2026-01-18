import { describe, expect, it, vi } from 'vitest';

import { generateId, groupBy,sleep, truncate, uniqueBy } from '../helpers';

describe('helpers', () => {
  describe('sleep', () => {
    it('should resolve after specified time', async () => {
      vi.useFakeTimers();
      const promise = sleep(1000);
      
      vi.advanceTimersByTime(1000);
      
      await expect(promise).resolves.toBeUndefined();
      vi.useRealTimers();
    });
  });

  describe('truncate', () => {
    it('should truncate string longer than length', () => {
      expect(truncate('Hello World', 5)).toBe('Hello...');
    });

    it('should not truncate string shorter than or equal to length', () => {
      expect(truncate('Hello', 5)).toBe('Hello');
      expect(truncate('Hi', 5)).toBe('Hi');
    });
  });

  describe('generateId', () => {
    it('should generate string of specified length', () => {
      expect(generateId(8)).toHaveLength(8);
      expect(generateId(12)).toHaveLength(12);
    });

    it('should default to length 8', () => {
      expect(generateId()).toHaveLength(8);
    });

    it('should generate different IDs', () => {
      const id1 = generateId();
      const id2 = generateId();
      expect(id1).not.toBe(id2);
    });
  });

  describe('uniqueBy', () => {
    it('should remove duplicates based on key', () => {
      const data = [
        { id: 1, name: 'A' },
        { id: 2, name: 'B' },
        { id: 1, name: 'C' },
      ];
      const result = uniqueBy(data, 'id');
      expect(result).toHaveLength(2);
      expect(result).toEqual([
        { id: 1, name: 'A' },
        { id: 2, name: 'B' },
      ]);
    });

    it('should return empty array for empty input', () => {
      expect(uniqueBy([], 'id')).toEqual([]);
    });
  });

  describe('groupBy', () => {
    it('should group elements by key', () => {
      const data = [
        { category: 'A', value: 1 },
        { category: 'B', value: 2 },
        { category: 'A', value: 3 },
      ];
      const result = groupBy(data, 'category');
      expect(result).toEqual({
        A: [
          { category: 'A', value: 1 },
          { category: 'A', value: 3 },
        ],
        B: [{ category: 'B', value: 2 }],
      });
    });

    it('should return empty object for empty input', () => {
      expect(groupBy([], 'category')).toEqual({});
    });
  });
});
