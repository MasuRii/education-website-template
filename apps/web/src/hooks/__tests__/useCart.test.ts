import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';

import { useCart } from '../useCart';

const mockCourse = {
  id: '1',
  title: 'Test Course',
  price: 99.99,
  thumbnail: 'test.jpg',
  instructorId: 'i1',
  categoryId: 'c1',
  level: 'beginner',
  duration: 60,
  rating: 4.5,
  reviewCount: 10,
  enrollmentCount: 100,
  isPublished: true,
  createdAt: '2021-01-01',
  tags: [],
  skills: [],
} as any;

describe('useCart', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('should initialize with empty cart', () => {
    const { result } = renderHook(() => useCart());
    expect(result.current.cartItems).toEqual([]);
    expect(result.current.cartCount).toBe(0);
    expect(result.current.cartTotal).toBe(0);
  });

  it('should add item to cart', () => {
    const { result } = renderHook(() => useCart());

    act(() => {
      result.current.addToCart(mockCourse);
    });

    expect(result.current.cartItems).toEqual([mockCourse]);
    expect(result.current.cartCount).toBe(1);
    expect(result.current.cartTotal).toBe(mockCourse.price);
  });

  it('should not add duplicate item to cart', () => {
    const { result } = renderHook(() => useCart());

    act(() => {
      result.current.addToCart(mockCourse);
      result.current.addToCart(mockCourse);
    });

    expect(result.current.cartItems).toHaveLength(1);
  });

  it('should remove item from cart', () => {
    const { result } = renderHook(() => useCart());

    act(() => {
      result.current.addToCart(mockCourse);
    });

    expect(result.current.cartCount).toBe(1);

    act(() => {
      result.current.removeFromCart(mockCourse.id);
    });

    expect(result.current.cartItems).toEqual([]);
    expect(result.current.cartCount).toBe(0);
  });

  it('should clear cart', () => {
    const { result } = renderHook(() => useCart());

    act(() => {
      result.current.addToCart(mockCourse);
    });

    expect(result.current.cartCount).toBe(1);

    act(() => {
      result.current.clearCart();
    });

    expect(result.current.cartItems).toEqual([]);
  });

  it('should check if item is in cart', () => {
    const { result } = renderHook(() => useCart());

    expect(result.current.isInCart(mockCourse.id)).toBe(false);

    act(() => {
      result.current.addToCart(mockCourse);
    });

    expect(result.current.isInCart(mockCourse.id)).toBe(true);
  });
});
