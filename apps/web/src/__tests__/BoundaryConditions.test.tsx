import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import CourseCard from '../components/Features/CourseCard';
import { useCourse } from '../hooks/useCourse';
import { useLessons } from '../hooks/useLessons';
import CourseDetail from '../pages/CourseDetail';
import { useCartStore, useUserStore } from '../store';
import { Course } from '../types';

// Mock hooks and stores
vi.mock('../hooks/useCourse', () => ({
  useCourse: vi.fn(),
}));

vi.mock('../hooks/useLessons', () => ({
  useLessons: vi.fn(),
}));

vi.mock('../store', () => {
  const cartMock = {
    addToCart: vi.fn(),
    isInCart: vi.fn().mockReturnValue(false),
    items: [],
  };
  const userMock = {
    enrolledCourses: [],
    enrollInCourse: vi.fn(),
    isAuthenticated: false,
  };
  const demoModalMock = {
    openModal: vi.fn(),
    closeModal: vi.fn(),
    isOpen: false,
  };
  return {
    useCartStore: vi.fn((fn: any) => (fn ? fn(cartMock) : cartMock)),
    useUserStore: vi.fn((fn: any) => (fn ? fn(userMock) : userMock)),
    useDemoModalStore: vi.fn((fn: any) => (fn ? fn(demoModalMock) : demoModalMock)),
  };
});

vi.mock('../context/ToastContext', () => ({
  useToast: () => ({
    addToast: vi.fn(),
  }),
}));

const longTitle = 'A'.repeat(200);
const longDescription = 'B'.repeat(1000);

const mockCourse: Course = {
  id: '1',
  title: longTitle,
  description: longDescription,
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

describe('Boundary Conditions', () => {
  const mockCartStore = {
    addToCart: vi.fn(),
    isInCart: vi.fn().mockReturnValue(false),
  };

  const mockUserStore = {
    enrolledCourses: [],
    enrollInCourse: vi.fn(),
    isAuthenticated: false,
  };

  beforeEach(() => {
    vi.clearAllMocks();
    (useCartStore as any).mockImplementation((fn: any) => fn ? fn(mockCartStore) : mockCartStore);
    (useUserStore as any).mockImplementation((fn: any) => fn ? fn(mockUserStore) : mockUserStore);
    (useCourse as any).mockReturnValue({
      course: mockCourse,
      loading: false,
      error: null,
      refetch: vi.fn(),
    });
    (useLessons as any).mockReturnValue({
      lessons: [],
      loading: false,
      error: null,
    });
  });

  it('renders CourseCard with extremely long title and description without crashing', () => {
    render(
      <MemoryRouter>
        <CourseCard course={mockCourse} />
      </MemoryRouter>
    );

    const titleElement = screen.getByText(longTitle);
    expect(titleElement).toBeDefined();
    // Check if line-clamp is applied (though we can't easily verify visual overflow in JSDOM)
    expect(titleElement.className).toContain('line-clamp-2');
  });

  it('renders CourseDetail with extremely long title and description without crashing', () => {
    render(
      <MemoryRouter initialEntries={['/courses/1']}>
        <Routes>
          <Route path="/courses/:id" element={<CourseDetail />} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText(longTitle)).toBeDefined();
    expect(screen.getByText(longDescription)).toBeDefined();
  });

  it('handles small mobile viewport dimensions', () => {
    // Mock window.innerWidth
    const originalInnerWidth = window.innerWidth;
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 320,
    });
    fireEvent(window, new Event('resize'));

    render(
      <MemoryRouter>
        <CourseCard course={mockCourse} />
      </MemoryRouter>
    );

    // Verify it still renders
    expect(screen.getByText(longTitle)).toBeDefined();

    // Reset innerWidth
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: originalInnerWidth,
    });
  });
});
