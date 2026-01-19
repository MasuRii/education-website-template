import { act, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { useCartStore, useUserStore } from '../../store';
import { Course } from '../../types';
import Cart from '../Cart';

// Mock the stores
vi.mock('../../store', () => ({
  useCartStore: vi.fn(),
  useUserStore: vi.fn(),
}));

const mockNavigate = vi.fn();

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

describe('Cart Page', () => {
  const mockCourses: Course[] = [
    {
      id: '1',
      title: 'Course 1',
      description: 'Description 1',
      thumbnail: 'thumb1.jpg',
      price: 100,
      level: 'beginner' as const,
      duration: 60,
      instructorId: 'inst1',
      categoryId: 'cat1',
      rating: 4.5,
      reviewCount: 100,
      enrollmentCount: 1000,
      isPublished: true,
      createdAt: new Date().toISOString(),
      tags: ['tag1'],
      skills: ['skill1'],
    },
    {
      id: '2',
      title: 'Course 2',
      description: 'Description 2',
      thumbnail: 'thumb2.jpg',
      price: 50,
      level: 'intermediate' as const,
      duration: 120,
      instructorId: 'inst2',
      categoryId: 'cat2',
      rating: 4.8,
      reviewCount: 200,
      enrollmentCount: 2000,
      isPublished: true,
      createdAt: new Date().toISOString(),
      tags: ['tag2'],
      skills: ['skill2'],
    },
  ];

  const mockCartStore = {
    items: [] as Course[],
    removeFromCart: vi.fn(),
    getCartTotal: vi.fn(),
    clearCart: vi.fn(),
    getCartCount: vi.fn(),
  };

  const mockUserStore = {
    user: null as any,
    enrollInCourse: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();
    (useCartStore as any).mockReturnValue(mockCartStore);
    (useUserStore as any).mockReturnValue(mockUserStore);
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders empty cart state correctly', () => {
    mockCartStore.items = [];

    render(
      <MemoryRouter>
        <Cart />
      </MemoryRouter>
    );

    expect(screen.getByText(/Your cart is empty/i)).toBeInTheDocument();
    expect(screen.getByText(/Start browsing our catalog/i)).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /Browse Courses/i })
    ).toBeInTheDocument();
  });

  it('renders cart items correctly', () => {
    mockCartStore.items = mockCourses;
    mockCartStore.getCartTotal.mockReturnValue(150);

    render(
      <MemoryRouter>
        <Cart />
      </MemoryRouter>
    );

    expect(screen.getByText(/Shopping Cart \(2\)/i)).toBeInTheDocument();
    expect(screen.getByText('Course 1')).toBeInTheDocument();
    expect(screen.getByText('Course 2')).toBeInTheDocument();

    // Total might appear multiple times (Original Price and Total)
    const totalElements = screen.getAllByText('$150.00');
    expect(totalElements.length).toBeGreaterThanOrEqual(1);
  });

  it('allows removing an item from the cart', () => {
    mockCartStore.items = [mockCourses[0] as Course];
    mockCartStore.getCartTotal.mockReturnValue(100);

    render(
      <MemoryRouter>
        <Cart />
      </MemoryRouter>
    );

    const removeButton = screen.getByTitle(/Remove from cart/i);
    fireEvent.click(removeButton);

    expect(mockCartStore.removeFromCart).toHaveBeenCalledWith('1');
  });

  it('allows clearing the cart', () => {
    mockCartStore.items = mockCourses;
    mockCartStore.getCartTotal.mockReturnValue(150);

    render(
      <MemoryRouter>
        <Cart />
      </MemoryRouter>
    );

    const clearButton = screen.getByText(/Clear Cart/i);
    fireEvent.click(clearButton);

    expect(mockCartStore.clearCart).toHaveBeenCalled();
  });

  it('applies a valid promo code', async () => {
    mockCartStore.items = mockCourses;
    mockCartStore.getCartTotal.mockReturnValue(150);

    render(
      <MemoryRouter>
        <Cart />
      </MemoryRouter>
    );

    const promoInput = screen.getByPlaceholderText(/Enter code/i);
    const applyButton = screen.getByRole('button', { name: /Apply/i });

    fireEvent.change(promoInput, { target: { value: 'EDUTECH10' } });
    fireEvent.click(applyButton);

    act(() => {
      vi.runAllTimers();
    });

    expect(
      screen.getByText(/Promo code applied successfully!/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/Discount \(EDUTECH10\)/i)).toBeInTheDocument();
    expect(screen.getByText('$135.00')).toBeInTheDocument();
  });

  it('shows error for invalid promo code', async () => {
    mockCartStore.items = mockCourses;
    mockCartStore.getCartTotal.mockReturnValue(150);

    render(
      <MemoryRouter>
        <Cart />
      </MemoryRouter>
    );

    const promoInput = screen.getByPlaceholderText(/Enter code/i);
    const applyButton = screen.getByRole('button', { name: /Apply/i });

    fireEvent.change(promoInput, { target: { value: 'INVALID' } });
    fireEvent.click(applyButton);

    act(() => {
      vi.runAllTimers();
    });

    expect(screen.getByText(/Invalid promo code/i)).toBeInTheDocument();
  });

  it('handles checkout successfully when user is logged in', async () => {
    mockCartStore.items = mockCourses;
    mockCartStore.getCartTotal.mockReturnValue(150);
    mockUserStore.user = {
      id: 'user1',
      name: 'John Doe',
      email: 'john@example.com',
    } as any;

    render(
      <MemoryRouter>
        <Cart />
      </MemoryRouter>
    );

    const checkoutButton = screen.getByRole('button', {
      name: /Proceed to Checkout/i,
    });
    fireEvent.click(checkoutButton);

    // Wait for the mock checkout process
    await act(async () => {
      vi.runAllTimers();
    });

    expect(mockUserStore.enrollInCourse).toHaveBeenCalledTimes(2);
    expect(mockUserStore.enrollInCourse).toHaveBeenCalledWith('1');
    expect(mockUserStore.enrollInCourse).toHaveBeenCalledWith('2');
    expect(mockCartStore.clearCart).toHaveBeenCalled();
    expect(mockNavigate).toHaveBeenCalledWith(
      '/my-courses',
      expect.any(Object)
    );
  });

  it('redirects to login when checking out while not logged in', () => {
    mockCartStore.items = mockCourses;
    mockCartStore.getCartTotal.mockReturnValue(150);
    mockUserStore.user = null;

    render(
      <MemoryRouter>
        <Cart />
      </MemoryRouter>
    );

    const checkoutButton = screen.getByRole('button', {
      name: /Proceed to Checkout/i,
    });
    fireEvent.click(checkoutButton);

    expect(mockNavigate).toHaveBeenCalledWith('/login', {
      state: { from: { pathname: '/cart' } },
    });
    expect(mockUserStore.enrollInCourse).not.toHaveBeenCalled();
    expect(mockCartStore.clearCart).not.toHaveBeenCalled();
  });
});
