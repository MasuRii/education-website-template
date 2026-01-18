import { beforeEach, describe, expect, it } from 'vitest';

import { Course } from '../../types/course';
import { useCartStore } from '../useCartStore';

const mockCourse: Course = {
  id: 'course-1',
  title: 'React Fundamentals',
  description: 'Learn the basics of React.',
  thumbnail: 'react.jpg',
  price: 99.99,
  level: 'beginner',
  duration: 120,
  instructorId: 'inst-1',
  categoryId: 'cat-1',
  rating: 4.5,
  reviewCount: 100,
  enrollmentCount: 1000,
  isPublished: true,
  createdAt: new Date().toISOString(),
  tags: ['react', 'frontend'],
  skills: ['React Hooks', 'JSX'],
};

const mockCourse2: Course = {
  ...mockCourse,
  id: 'course-2',
  title: 'Advanced TypeScript',
  price: 149.99,
};

describe('useCartStore', () => {
  beforeEach(() => {
    // Reset store state
    useCartStore.setState({
      items: [],
    });
  });

  it('should initialize with empty items', () => {
    const state = useCartStore.getState();
    expect(state.items).toEqual([]);
    expect(state.getCartCount()).toBe(0);
    expect(state.getCartTotal()).toBe(0);
  });

  describe('addToCart', () => {
    it('should add a course to the cart', () => {
      useCartStore.getState().addToCart(mockCourse);
      
      const state = useCartStore.getState();
      expect(state.items).toHaveLength(1);
      expect(state.items[0]).toEqual(mockCourse);
    });

    it('should not add the same course twice', () => {
      useCartStore.getState().addToCart(mockCourse);
      useCartStore.getState().addToCart(mockCourse);
      
      const state = useCartStore.getState();
      expect(state.items).toHaveLength(1);
    });
  });

  describe('removeFromCart', () => {
    it('should remove a course from the cart', () => {
      useCartStore.setState({ items: [mockCourse, mockCourse2] });
      
      useCartStore.getState().removeFromCart(mockCourse.id);
      
      const state = useCartStore.getState();
      expect(state.items).toHaveLength(1);
      expect(state.items[0]?.id).toBe(mockCourse2.id);
    });

    it('should do nothing if course id does not exist', () => {
      useCartStore.setState({ items: [mockCourse] });
      
      useCartStore.getState().removeFromCart('non-existent');
      
      const state = useCartStore.getState();
      expect(state.items).toHaveLength(1);
    });
  });

  describe('clearCart', () => {
    it('should remove all items from the cart', () => {
      useCartStore.setState({ items: [mockCourse, mockCourse2] });
      
      useCartStore.getState().clearCart();
      
      const state = useCartStore.getState();
      expect(state.items).toHaveLength(0);
    });
  });

  describe('isInCart', () => {
    it('should return true if course is in cart', () => {
      useCartStore.setState({ items: [mockCourse] });
      
      expect(useCartStore.getState().isInCart(mockCourse.id)).toBe(true);
    });

    it('should return false if course is not in cart', () => {
      expect(useCartStore.getState().isInCart(mockCourse.id)).toBe(false);
    });
  });

  describe('getCartTotal', () => {
    it('should calculate the total price of all items', () => {
      useCartStore.setState({ items: [mockCourse, mockCourse2] });
      
      const expectedTotal = mockCourse.price + mockCourse2.price;
      expect(useCartStore.getState().getCartTotal()).toBe(expectedTotal);
    });

    it('should return 0 for empty cart', () => {
      expect(useCartStore.getState().getCartTotal()).toBe(0);
    });
  });

  describe('getCartCount', () => {
    it('should return the number of items in the cart', () => {
      useCartStore.setState({ items: [mockCourse, mockCourse2] });
      
      expect(useCartStore.getState().getCartCount()).toBe(2);
    });

    it('should return 0 for empty cart', () => {
      expect(useCartStore.getState().getCartCount()).toBe(0);
    });
  });
});
