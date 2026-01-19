import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';

import { useCourses } from '../../hooks/useCourses';
import { useFetch } from '../../hooks/useFetch';
import Landing from '../Landing';

// Mock the hooks
vi.mock('../../hooks/useCourses', () => ({
  useCourses: vi.fn(),
}));

vi.mock('../../hooks/useFetch', () => ({
  useFetch: vi.fn(),
}));

describe('Landing Page', () => {
  const mockCourses = [
    {
      id: '1',
      title: 'Course 1',
      description: 'Description 1',
      thumbnail: 'thumb1.jpg',
      price: 10,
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
  ];

  const mockTestimonials = [
    {
      id: '1',
      userId: 'user1',
      name: 'User 1',
      avatar: 'avatar1.jpg',
      role: 'Student',
      quote: 'Great course!',
      rating: 5,
      date: new Date().toISOString(),
    },
  ];

  it('renders all sections correctly', () => {
    (useCourses as any).mockReturnValue({
      courses: mockCourses,
      loading: false,
      error: null,
    });

    (useFetch as any).mockReturnValue({
      data: mockTestimonials,
      loading: false,
      error: null,
      refetch: vi.fn(),
    });

    render(
      <MemoryRouter>
        <Landing />
      </MemoryRouter>
    );

    // Check for Hero section content
    expect(screen.getByText(/Master New Skills with/i)).toBeInTheDocument();

    // Check for TrustedBy section
    expect(
      screen.getByText(/Trusted by leading companies worldwide/i)
    ).toBeInTheDocument();

    // Check for Stats section
    expect(screen.getByText(/Happy Students/i)).toBeInTheDocument();

    // Check for Features section
    expect(screen.getByText(/Why Choose Us/i)).toBeInTheDocument();

    // Check for CoursesPreview section
    expect(screen.getByText(/Featured Courses/i)).toBeInTheDocument();
    expect(screen.getByText('Course 1')).toBeInTheDocument();

    // Check for Testimonials section
    expect(
      screen.getByText(/Trusted by thousands of students/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/Great course!/i)).toBeInTheDocument();

    // Check for CTA section
    expect(
      screen.getByText(/Ready to Start Your Learning Journey/i)
    ).toBeInTheDocument();
  });

  it('renders loading states for courses and testimonials', () => {
    (useCourses as any).mockReturnValue({
      courses: [],
      loading: true,
      error: null,
    });

    (useFetch as any).mockReturnValue({
      data: null,
      loading: true,
      error: null,
      refetch: vi.fn(),
    });

    render(
      <MemoryRouter>
        <Landing />
      </MemoryRouter>
    );

    // Skeletons are rendered using a div with an animate-pulse class (common for Skeletons)
    // We can check for the presence of elements that are only there during loading
    // In CoursesPreview, it renders 4 skeletons
    // In Testimonials, it renders 3 skeletons
  });
});
