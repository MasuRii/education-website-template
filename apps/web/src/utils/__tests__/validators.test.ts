import { describe, expect, it } from 'vitest';

import {
  isRequired,
  isValidEmail,
  isValidPassword,
  isValidUrl,
  minLength,
} from '../validators';

describe('validators', () => {
  describe('isValidEmail', () => {
    it('returns true for valid email addresses', () => {
      expect(isValidEmail('test@example.com')).toBe(true);
      expect(isValidEmail('user.name@domain.co.uk')).toBe(true);
      expect(isValidEmail('user+alias@gmail.com')).toBe(true);
    });

    it('returns false for invalid email addresses', () => {
      expect(isValidEmail('test@example')).toBe(false);
      expect(isValidEmail('testexample.com')).toBe(false);
      expect(isValidEmail('@example.com')).toBe(false);
      expect(isValidEmail('test@.com')).toBe(false);
      expect(isValidEmail('')).toBe(false);
    });
  });

  describe('isValidPassword', () => {
    it('returns true for passwords meeting requirements', () => {
      expect(isValidPassword('Password123')).toBe(true);
      expect(isValidPassword('validPass1')).toBe(true);
    });

    it('returns false for passwords failing requirements', () => {
      expect(isValidPassword('short1')).toBe(false); // too short
      expect(isValidPassword('password')).toBe(false); // no number
      expect(isValidPassword('12345678')).toBe(false); // no letter
      expect(isValidPassword('')).toBe(false);
    });
  });

  describe('isRequired', () => {
    it('returns true for non-empty values', () => {
      expect(isRequired('hello')).toBe(true);
      expect(isRequired(0)).toBe(true);
      expect(isRequired(false)).toBe(true);
      expect(isRequired(['item'])).toBe(true);
      expect(isRequired({ key: 'value' })).toBe(true);
    });

    it('returns false for empty values', () => {
      expect(isRequired('')).toBe(false);
      expect(isRequired('   ')).toBe(false);
      expect(isRequired(null)).toBe(false);
      expect(isRequired(undefined)).toBe(false);
      expect(isRequired([])).toBe(false);
    });
  });

  describe('isValidUrl', () => {
    it('returns true for valid URLs', () => {
      expect(isValidUrl('https://example.com')).toBe(true);
      expect(isValidUrl('http://localhost:3000')).toBe(true);
      expect(isValidUrl('ftp://files.example.com')).toBe(true);
    });

    it('returns false for invalid URLs', () => {
      expect(isValidUrl('not-a-url')).toBe(false);
      expect(isValidUrl('example.com')).toBe(false); // No protocol
      expect(isValidUrl('')).toBe(false);
    });
  });

  describe('minLength', () => {
    it('returns true if string meets or exceeds minimum length', () => {
      expect(minLength('hello', 5)).toBe(true);
      expect(minLength('hello world', 5)).toBe(true);
    });

    it('returns false if string is shorter than minimum length', () => {
      expect(minLength('hi', 5)).toBe(false);
      expect(minLength('', 1)).toBe(false);
    });
  });
});
