import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { useDemoModalStore } from '../../store/useDemoModalStore';
import { useExternalLink } from '../useExternalLink';

describe('useExternalLink', () => {
  beforeEach(() => {
    // Reset store state before each test
    useDemoModalStore.setState({
      isOpen: false,
      title: '',
      message: '',
      linkUrl: undefined,
    });
    vi.clearAllMocks();
  });

  describe('isExternalLink', () => {
    it('should return false for internal paths starting with /', () => {
      const { result } = renderHook(() => useExternalLink());
      expect(result.current.isExternalLink('/courses')).toBe(false);
      expect(result.current.isExternalLink('/about')).toBe(false);
    });

    it('should return false for anchors starting with #', () => {
      const { result } = renderHook(() => useExternalLink());
      expect(result.current.isExternalLink('#curriculum')).toBe(false);
    });

    it('should return true for social media domains (pattern matching)', () => {
      const { result } = renderHook(() => useExternalLink());
      expect(result.current.isExternalLink('twitter.com/masurii')).toBe(true);
      expect(result.current.isExternalLink('facebook.com/page')).toBe(true);
      expect(result.current.isExternalLink('linkedin.com/in/user')).toBe(true);
    });

    it('should return true for external origins', () => {
      const { result } = renderHook(() => useExternalLink());
      // Assuming window.location.origin is something like http://localhost:3000 in tests
      expect(result.current.isExternalLink('https://google.com')).toBe(true);
      expect(result.current.isExternalLink('https://github.com')).toBe(true);
    });

    it('should return false for current origin URLs', () => {
      const { result } = renderHook(() => useExternalLink());
      const currentOrigin = window.location.origin;
      expect(result.current.isExternalLink(`${currentOrigin}/home`)).toBe(false);
    });

    it('should return true for invalid URLs with protocol', () => {
      const { result } = renderHook(() => useExternalLink());
      expect(result.current.isExternalLink('https://')).toBe(true);
    });

    it('should return false for empty or undefined URLs', () => {
      const { result } = renderHook(() => useExternalLink());
      expect(result.current.isExternalLink('')).toBe(false);
      // @ts-expect-error - testing runtime behavior with null
      expect(result.current.isExternalLink(null)).toBe(false);
    });


    it('should return true for malformed URLs that throw in URL constructor', () => {
      const { result } = renderHook(() => useExternalLink());
      // http://[ is an invalid URL that throws when passed to new URL()
      expect(result.current.isExternalLink('http://[')).toBe(true);
    });

    it('should return false for javascript: links', () => {
      const { result } = renderHook(() => useExternalLink());
      expect(result.current.isExternalLink('javascript:alert(1)')).toBe(false);
    });

    it('should return false for mailto: and tel: links', () => {
      const { result } = renderHook(() => useExternalLink());
      expect(result.current.isExternalLink('mailto:test@example.com')).toBe(false);
      expect(result.current.isExternalLink('tel:+123456789')).toBe(false);
    });

    it('should handle extremely long strings without crashing', () => {
      const { result } = renderHook(() => useExternalLink());
      const longString = 'a'.repeat(10000);
      expect(() => result.current.isExternalLink(longString)).not.toThrow();
      expect(result.current.isExternalLink(longString)).toBe(false);
    });

    it('should return false for undefined or non-string inputs at runtime', () => {
      const { result } = renderHook(() => useExternalLink());
      // @ts-expect-error - testing runtime robustness with undefined
      expect(result.current.isExternalLink(undefined)).toBe(false);
      // @ts-expect-error - testing runtime robustness with object
      expect(result.current.isExternalLink({})).toBe(false);
    });

  });


  describe('handleLinkClick', () => {
    it('should intercept external links and open the modal', () => {
      const { result } = renderHook(() => useExternalLink());
      const url = 'https://twitter.com/masurii';
      
      let handled;
      act(() => {
        handled = result.current.handleLinkClick(url);
      });
      
      expect(handled).toBe(true);
      const state = useDemoModalStore.getState();
      expect(state.isOpen).toBe(true);
      expect(state.linkUrl).toBe(url);
      expect(state.title).toBe('External Link Notice');
    });

    it('should prevent default event behavior for external links', () => {
      const { result } = renderHook(() => useExternalLink());
      const url = 'https://twitter.com/masurii';
      const mockEvent = {
        preventDefault: vi.fn(),
      } as unknown as React.MouseEvent;
      
      act(() => {
        result.current.handleLinkClick(url, mockEvent);
      });
      
      expect(mockEvent.preventDefault).toHaveBeenCalled();
    });

    it('should not intercept internal links', () => {
      const { result } = renderHook(() => useExternalLink());
      const url = '/dashboard';
      const mockEvent = {
        preventDefault: vi.fn(),
      } as unknown as React.MouseEvent;
      
      let handled;
      act(() => {
        handled = result.current.handleLinkClick(url, mockEvent);
      });
      
      expect(handled).toBe(false);
      expect(mockEvent.preventDefault).not.toHaveBeenCalled();
      const state = useDemoModalStore.getState();
      expect(state.isOpen).toBe(false);
    });
  });
});
