import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { useWillChange } from '../useWillChange';

describe('useWillChange', () => {
  it('should initialize with default properties and not animating', () => {
    const { result } = renderHook(() => useWillChange());
    
    expect(result.current.isAnimating).toBe(false);
    expect(result.current.style).toEqual({});
  });

  it('should enable will-change on animation start', () => {
    const { result } = renderHook(() => useWillChange('transform'));
    
    act(() => {
      result.current.onAnimationStart();
    });
    
    expect(result.current.isAnimating).toBe(true);
    expect(result.current.style).toEqual({ willChange: 'transform' });
  });

  it('should disable will-change on animation complete', () => {
    const { result } = renderHook(() => useWillChange());
    
    act(() => {
      result.current.onAnimationStart();
    });
    expect(result.current.isAnimating).toBe(true);
    
    act(() => {
      result.current.onAnimationComplete();
    });
    
    expect(result.current.isAnimating).toBe(false);
    expect(result.current.style).toEqual({});
  });

  it('should support custom properties', () => {
    const { result } = renderHook(() => useWillChange('opacity, filter'));
    
    act(() => {
      result.current.onAnimationStart();
    });
    
    expect(result.current.style).toEqual({ willChange: 'opacity, filter' });
  });
});
