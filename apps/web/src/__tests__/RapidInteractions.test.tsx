import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import CourseCard from '../components/Features/CourseCard';
import Login from '../pages/Login';
import { useCartStore } from '../store';
import { useUserStore } from '../store/useUserStore';
import { Course } from '../types';

// Mock stores
vi.mock('../store/useUserStore', () => {
  const mock = {
    user: null,
    isLoading: false,
    error: null,
    login: vi.fn(),
    setError: vi.fn(),
    loginWithSocial: vi.fn(),
  };
  return {
    useUserStore: vi.fn((fn) => (fn ? fn(mock) : mock)),
  };
});

vi.mock('../store', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../store')>();
  const cartMock = {
    addToCart: vi.fn(),
    isInCart: vi.fn().mockReturnValue(false),
    items: [],
  };
  return {
    ...actual,
    useCartStore: vi.fn((fn) => (fn ? fn(cartMock) : cartMock)),
  };
});

const mockCourse: Course = {
  id: '1',
  title: 'Test Course',
  description: 'Test description',
  thumbnail: 'test.jpg',
  price: 99.99,
  level: 'beginner',
  duration: 120,
  instructorId: 'inst-1',
  categoryId: 'cat-1',
  rating: 4.5,
  reviewCount: 100,
  enrollmentCount: 1000,
  isPublished: true,
  createdAt: '2023-01-01',
  tags: ['Design'],
  skills: ['UI Design'],
};

describe('Rapid Interactions', () => {
  const mockUserStore = {
    user: null,
    isLoading: false,
    error: null,
    login: vi.fn(),
    setError: vi.fn(),
    loginWithSocial: vi.fn(),
  };

  const mockCartStore = {
    addToCart: vi.fn(),
    isInCart: vi.fn().mockReturnValue(false),
  };

  beforeEach(() => {
    vi.clearAllMocks();
    (useUserStore as any).mockImplementation((fn: any) => fn ? fn(mockUserStore) : mockUserStore);
    (useCartStore as any).mockImplementation((fn: any) => fn ? fn(mockCartStore) : mockCartStore);
  });

  it('prevents multiple login submissions when isLoading is true', async () => {
    mockUserStore.isLoading = true; // Simulate loading state

    render(
      <MemoryRouter>
        <Login />
      </MemoryRouter>
    );

    const submitButton = screen.getByRole('button', { name: /Sign In/i });

    // Button should be disabled
    expect(submitButton).toBeDisabled();

    // Attempting to click via fireEvent
    fireEvent.click(submitButton);

    // Should not call login because button is disabled
    expect(mockUserStore.login).not.toHaveBeenCalled();
  });

  it('prevents multiple add-to-cart clicks when course is already in cart', async () => {
    const { rerender } = render(
      <MemoryRouter>
        <CourseCard course={mockCourse} />
      </MemoryRouter>
    );

    // The button is in the hover overlay
    const addToCartButton = screen.getByRole('button');

    // First click
    fireEvent.click(addToCartButton);
    expect(mockCartStore.addToCart).toHaveBeenCalledTimes(1);

    // Mock that it's now in cart
    mockCartStore.isInCart.mockReturnValue(true);

    // Rerender to reflect state change - changing className to force re-render of memo component
    rerender(
      <MemoryRouter>
        <CourseCard course={mockCourse} className="updated" />
      </MemoryRouter>
    );

    const updatedButton = screen.getByRole('button');

    // It should be disabled now
    expect(updatedButton).toBeDisabled();

    // Second click attempt
    fireEvent.click(updatedButton);

    // Should still be 1
    expect(mockCartStore.addToCart).toHaveBeenCalledTimes(1);
  });
});
