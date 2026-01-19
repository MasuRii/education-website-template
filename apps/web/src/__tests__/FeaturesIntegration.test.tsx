import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React, { Suspense } from 'react';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { router } from '../router';
import { useCartStore, useCourseStore, useUserStore } from '../store';

// Mock Lucide icons
vi.mock('lucide-react', async (importOriginal) => {
  const actual = await importOriginal<typeof import('lucide-react')>();
  const mockIcons: any = {};
  Object.keys(actual).forEach((key) => {
    mockIcons[key] = (props: any) => (
      <div data-testid={`${key.toLowerCase()}-icon`} {...props} />
    );
  });
  return {
    ...mockIcons,
  };
});

const { mockCourse, mockCategory, mockInstructor, mockLesson } = vi.hoisted(
  () => {
    return {
      mockCourse: {
        id: 'course-1',
        title: 'React for Beginners',
        description: 'Learn React from scratch.',
        thumbnail: 'react.jpg',
        price: 49.99,
        level: 'beginner',
        duration: 60,
        instructorId: 'inst-1',
        categoryId: 'cat-1',
        rating: 4.8,
        reviewCount: 150,
        enrollmentCount: 5000,
        isPublished: true,
        createdAt: new Date().toISOString(),
        tags: ['react', 'web'],
        skills: ['Hooks', 'JSX'],
      } as any,
      mockCategory: {
        id: 'cat-1',
        name: 'Web Development',
        slug: 'web-development',
        icon: 'code',
        color: 'blue',
        description: 'Web dev courses',
        courseCount: 1,
      } as any,
      mockInstructor: {
        id: 'inst-1',
        name: 'Jane Doe',
        avatar: 'jane.jpg',
        bio: 'Expert React developer',
        expertise: ['React', 'JavaScript'],
        socialLinks: {},
        courseCount: 1,
        studentCount: 5000,
        rating: 4.9,
        joinedAt: new Date().toISOString(),
      } as any,
      mockLesson: {
        id: 'lesson-1',
        courseId: 'course-1',
        title: 'Introduction to React',
        content: '<p>Welcome to the course!</p>',
        videoUrl: 'https://youtube.com/embed/123',
        duration: 10,
        order: 1,
        type: 'video',
      } as any,
    };
  }
);

// Mock services
vi.mock('../services/courseService', () => ({
  fetchCourses: vi.fn().mockResolvedValue([mockCourse]),
  fetchCourseById: vi.fn().mockResolvedValue(mockCourse),
}));

vi.mock('../services/categoryService', () => ({
  fetchCategories: vi.fn().mockResolvedValue([mockCategory]),
  fetchCategoryBySlug: vi.fn().mockResolvedValue(mockCategory),
  fetchCategoryById: vi.fn().mockResolvedValue(mockCategory),
}));

vi.mock('../services/userService', () => ({
  fetchInstructors: vi.fn().mockResolvedValue([mockInstructor]),
  fetchInstructorById: vi.fn().mockResolvedValue(mockInstructor),
}));

vi.mock('../services/reviewService', () => ({
  fetchReviewsByCourse: vi.fn().mockResolvedValue([]),
}));

vi.mock('../services/lessonService', () => ({
  fetchLessonsByCourse: vi.fn().mockResolvedValue([mockLesson]),
  fetchLessonById: vi.fn().mockResolvedValue(mockLesson),
}));

describe('Features Integration', () => {
  beforeEach(() => {
    // Reset stores
    useCartStore.setState({ items: [] });
    useCourseStore.setState({
      courses: [],
      filters: {
        categoryId: null,
        level: null,
        priceRange: null,
        priceTypes: [],
        rating: null,
      },
      searchQuery: '',
    });
    useUserStore.setState({
      user: null,
      enrolledCourses: [],
      isAuthenticated: false,
    });
  });

  it('completes a full user flow: Browse -> Add to Cart -> Login -> Checkout -> Learn', async () => {
    const user = userEvent.setup();
    const routes = (router as any).routes;
    const testRouter = createMemoryRouter(routes, {
      initialEntries: ['/courses'],
    });

    render(
      <Suspense fallback={<div>Loading...</div>}>
        <RouterProvider router={testRouter} />
      </Suspense>
    );

    // Mock login to be instant for test
    const realLogin = useUserStore.getState().login;
    useUserStore.getState().login = async (email, _password) => {
      const user = {
        id: 'user-1',
        name: email.split('@')[0] || 'Test User',
        email,
        avatar: 'user.jpg',
        role: 'student' as const,
        enrolledCourses: [],
        completedCourses: [],
        createdAt: new Date().toISOString(),
      };
      useUserStore.setState({ user, isAuthenticated: true, isLoading: false });
    };

    try {
      // 1. Browse Courses
      await waitFor(() => {
        expect(screen.getByText('React for Beginners')).toBeInTheDocument();
      });

      // 2. View Course Detail
      const courseTitleLinks = screen.getAllByRole('link', {
        name: /react for beginners/i,
      });
      expect(courseTitleLinks.length).toBeGreaterThan(0);
      await user.click(courseTitleLinks[0]!);

      await waitFor(() => {
        expect(
          screen.getByText('Learn React from scratch.')
        ).toBeInTheDocument();
      });

      // 3. Add to Cart
      const addToCartButtons = screen.getAllByRole('button', {
        name: /add to cart/i,
      });
      await user.click(addToCartButtons[0]!);

      // Verify cart count in header (should be 1)
      const header = screen.getByRole('banner');
      await waitFor(() => {
        expect(within(header).getByText('1')).toBeInTheDocument();
      });

      // 4. Go to Cart
      const cartLink = screen.getByTestId('cart-link');
      await user.click(cartLink);

      await waitFor(() => {
        expect(screen.getByText(/Shopping Cart/i)).toBeInTheDocument();
        expect(screen.getByText('React for Beginners')).toBeInTheDocument();
      });

      // 5. Checkout (requires login)
      const checkoutButton = screen.getByRole('button', { name: /checkout/i });
      await user.click(checkoutButton);

      // Should redirect to login
      await waitFor(() => {
        expect(screen.getByText(/log in to your account/i)).toBeInTheDocument();
      });

      // Mock login via UI
      const emailInput = screen.getByLabelText(/email address/i);
      const passwordInput = screen.getByLabelText(/password/i);
      const loginButton = screen.getByRole('button', { name: /sign in/i });

      await user.type(emailInput, 'test@example.com');
      await user.type(passwordInput, 'password123');
      await user.click(loginButton);

      // After login, should redirect back to cart (or dashboard, but our fix in Cart.tsx should handle return)
      // Actually Login.tsx by default goes to /dashboard if no state.from
      // In Cart.tsx we added state: { from: '/cart' }

      await waitFor(() => {
        expect(screen.getByText(/Shopping Cart/i)).toBeInTheDocument();
      });

      // Click checkout again
      const finalCheckoutButtons = screen.getAllByRole('button', {
        name: /checkout/i,
      });
      await user.click(finalCheckoutButtons[0]!);

      // After checkout, should navigate to My Courses and cart should be empty in state
      await waitFor(
        () => {
          expect(screen.getByText('My Learning')).toBeInTheDocument();
        },
        { timeout: 3000 }
      );

      expect(useUserStore.getState().enrolledCourses).toContain('course-1');
      expect(useCartStore.getState().items.length).toBe(0);

      // 6. Start Learning
      const continueButton = screen.getByRole('link', {
        name: /continue learning/i,
      });
      await user.click(continueButton);

      await waitFor(() => {
        expect(screen.getByText('Introduction to React')).toBeInTheDocument();
        expect(screen.getByText('Welcome to the course!')).toBeInTheDocument();
      });
    } finally {
      // Restore real login
      useUserStore.getState().login = realLogin;
    }
  });
});
