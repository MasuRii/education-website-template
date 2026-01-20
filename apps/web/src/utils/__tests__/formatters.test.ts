import { describe, expect, it } from 'vitest';

import {
  formatCurrency,
  formatDate,
  formatDuration,
  formatNumber,
} from '../formatters';

describe('formatters', () => {
  describe('formatCurrency', () => {
    it('formats a number as USD by default', () => {
      // Use a regex to match because of different whitespace characters in Intl output
      expect(formatCurrency(99.99)).toMatch(/\$99\.99/);
    });

    it('formats a number as EUR', () => {
      expect(formatCurrency(99.99, 'EUR')).toMatch(/€99\.99/);
    });

    it('formats a number with a different locale', () => {
      // In German locale, decimal separator is comma and currency symbol is after the number
      expect(formatCurrency(99.99, 'EUR', 'de-DE')).toMatch(/99,99\s*€/);
    });
  });

  describe('formatDuration', () => {
    it('formats minutes as minutes when less than an hour', () => {
      expect(formatDuration(45)).toBe('45m');
    });

    it('formats minutes as hours when exactly an hour or more', () => {
      expect(formatDuration(60)).toBe('1h');
      expect(formatDuration(120)).toBe('2h');
    });

    it('formats minutes as hours and minutes', () => {
      expect(formatDuration(75)).toBe('1h 15m');
      expect(formatDuration(150)).toBe('2h 30m');
    });

    it('handles 0 minutes', () => {
      expect(formatDuration(0)).toBe('0m');
    });
  });

  describe('formatDate', () => {
    it('formats a Date object', () => {
      const date = new Date('2026-01-18T12:00:00Z');
      expect(formatDate(date)).toMatch(/January 18, 2026/);
    });

    it('formats an ISO string', () => {
      expect(formatDate('2026-01-18T12:00:00Z')).toMatch(/January 18, 2026/);
    });

    it('formats with a different locale', () => {
      expect(formatDate('2026-01-18T12:00:00Z', 'de-DE')).toMatch(
        /18\.\s*Januar\s*2026/
      );
    });

    it('handles null and undefined', () => {
      expect(formatDate(null as any)).toBe('Invalid Date');
      expect(formatDate(undefined as any)).toBe('Invalid Date');
    });

    it('handles invalid date strings', () => {
      expect(formatDate('invalid-date')).toBe('invalid-date');
    });

    it('handles non-date and non-string types', () => {
      expect(formatDate(123 as any)).toBe('Invalid Date');
      expect(formatDate({} as any)).toBe('Invalid Date');
    });
  });

  describe('formatNumber', () => {
    it('formats small numbers normally', () => {
      expect(formatNumber(123)).toBe('123');
    });

    it('formats large numbers into compact strings', () => {
      expect(formatNumber(1200)).toBe('1.2K');
      expect(formatNumber(1000000)).toBe('1M');
    });

    it('handles decimal places for compact display', () => {
      expect(formatNumber(1234567)).toBe('1.2M');
    });

    it('handles different locales', () => {
      // Some locales might use different characters for K/M
      expect(formatNumber(1200, 'en-US')).toBe('1.2K');
    });
  });
});
