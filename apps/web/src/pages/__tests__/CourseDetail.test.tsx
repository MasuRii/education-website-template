import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { useCourse } from '../../hooks/useCourse';
import { useLessons } from '../../hooks/useLessons';
import { fetchCourses } from '../../services/courseService';
import { fetchReviewsByCourse } from '../../services/reviewService';
import { fetchInstructorById } from '../../services/userService';
import { useCartStore, useUserStore } from '../../store';
import CourseDetail from '../CourseDetail';

// Mock the hooks
vi.mock('../../hooks/useCourse', () => ({
  useCourse: vi.fn(),
}));

vi.mock('../../hooks/useLessons', () => ({
  useLessons: vi.fn(),
}));

// Mock the services
vi.mock('../../services/courseService', () => ({
  fetchCourses: vi.fn(),
}));

vi.mock('../../services/reviewService', () => ({
  fetchReviewsByCourse: vi.fn(),
}));

vi.mock('../../services/userService', () => ({
  fetchInstructorById: vi.fn(),
}));

// Mock the stores
vi.mock('../../store', () => {
  const cartStore = {
    addToCart: vi.fn(),
    isInCart: vi.fn(),
  };
  const userStore = {
    enrolledCourses: [],
    enrollInCourse: vi.fn(),
    isAuthenticated: true,
  };
  const demoModalStore = {
    openModal: vi.fn(),
    closeModal: vi.fn(),
    isOpen: false,
  };
  return {
    useCartStore: vi.fn((fn: any) => (fn ? fn(cartStore) : cartStore)),
    useUserStore: vi.fn((fn: any) => (fn ? fn(userStore) : userStore)),
    useDemoModalStore: vi.fn((fn: any) => (fn ? fn(demoModalStore) : demoModalStore)),
  };
});

// Mock react-router-dom
const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useParams: () => ({ id: '1' }),
    useNavigate: () => mockNavigate,
  };
});

describe('CourseDetail Page', () => {
  const mockCourse = {
    id: '1',
    title: 'React Basics',
    description: 'Learn React from scratch',
    thumbnail: 'thumb1.jpg',
    price: 99.99,
    level: 'beginner',
    duration: 120,
    instructorId: 'inst1',
    categoryId: 'cat1',
    rating: 4.8,
    reviewCount: 150,
    enrollmentCount: 2000,
    isPublished: true,
    createdAt: '2023-01-01T00:00:00.000Z',
    tags: ['react', 'frontend'],
    skills: ['react'],
  };

  const mockLessons = [
    {
      id: 'l1',
      courseId: '1',
      title: 'Introduction',
      videoUrl: 'https://youtube.com/embed/123',
      duration: 10,
      order: 1,
      type: 'video',
    },
    {
      id: 'l2',
      courseId: '1',
      title: 'Components',
      videoUrl: 'https://youtube.com/embed/456',
      duration: 15,
      order: 2,
      type: 'video',
    },
  ];

  const mockInstructor = {
    id: 'inst1',
    name: 'John Doe',
    avatar: 'avatar1.jpg',
    bio: 'React Expert',
    expertise: ['React', 'JavaScript'],
    socialLinks: { twitter: '#', linkedin: '#', youtube: '#' },
    courseCount: 5,
    studentCount: 10000,
    rating: 4.9,
    joinedAt: '2021-01-01T00:00:00.000Z',
  };

  const mockReviews = [
    {
      id: 'r1',
      userId: 'u1',
      courseId: '1',
      rating: 5,
      comment: 'Great course!',
      helpful: 10,
      createdAt: '2023-06-01T00:00:00.000Z',
    },
  ];

  const mockAddToCart = vi.fn();
  const mockIsInCart = vi.fn();
  const mockEnrollInCourse = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();

    (useCourse as any).mockReturnValue({
      course: mockCourse,
      loading: false,
      error: null,
    });

    (useLessons as any).mockReturnValue({
      lessons: mockLessons,
      loading: false,
      error: null,
    });

    (fetchInstructorById as any).mockResolvedValue(mockInstructor);
    (fetchReviewsByCourse as any).mockResolvedValue(mockReviews);
    (fetchCourses as any).mockResolvedValue([]);

    (useCartStore as any).mockImplementation((fn: any) => {
      const mock = {
        addToCart: mockAddToCart,
        isInCart: mockIsInCart,
      };
      return fn ? fn(mock) : mock;
    });

    (useUserStore as any).mockImplementation((fn: any) => {
      const mock = {
        enrolledCourses: [],
        enrollInCourse: mockEnrollInCourse,
        isAuthenticated: true,
      };
      return fn ? fn(mock) : mock;
    });

    mockIsInCart.mockReturnValue(false);
  });

  it('renders course details correctly', async () => {
    render(
      <MemoryRouter>
        <CourseDetail />
      </MemoryRouter>
    );

    expect(screen.getByText('React Basics')).toBeInTheDocument();
    expect(screen.getByText('Learn React from scratch')).toBeInTheDocument();
    expect(screen.getAllByText('$99.99').length).toBeGreaterThan(0);
    expect(screen.getAllByText('beginner').length).toBeGreaterThan(0);
    expect(screen.getByText('2,000 students enrolled')).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getAllByText(/John Doe/).length).toBeGreaterThan(0);
    });
  });

  it('shows loading state', () => {
    (useCourse as any).mockReturnValue({
      course: null,
      loading: true,
      error: null,
    });

    render(
      <MemoryRouter>
        <CourseDetail />
      </MemoryRouter>
    );

    expect(screen.getByTestId('course-detail-skeleton')).toBeInTheDocument();
  });

  it('shows error state when course fetch fails', () => {
    (useCourse as any).mockReturnValue({
      course: null,
      loading: false,
      error: new Error('Failed to fetch'),
    });

    render(
      <MemoryRouter>
        <CourseDetail />
      </MemoryRouter>
    );

    expect(
      screen.getByText('Failed to load course details')
    ).toBeInTheDocument();
    expect(screen.getByText('Failed to fetch')).toBeInTheDocument();
  });

  it('shows empty state when course is not found', () => {
    (useCourse as any).mockReturnValue({
      course: null,
      loading: false,
      error: null,
    });

    render(
      <MemoryRouter>
        <CourseDetail />
      </MemoryRouter>
    );

    expect(screen.getByText('Course not found')).toBeInTheDocument();
  });

  it('handles enrollment for authenticated user', async () => {
    render(
      <MemoryRouter>
        <CourseDetail />
      </MemoryRouter>
    );

    const enrollButtons = screen.getAllByText('Enroll Now');
    fireEvent.click(enrollButtons[0]!);

    expect(mockEnrollInCourse).toHaveBeenCalledWith('1');
    expect(mockNavigate).toHaveBeenCalledWith('/courses/1/learn');
  });

  it('redirects to login when unauthenticated user tries to enroll', () => {
    (useUserStore as any).mockReturnValue({
      enrolledCourses: [],
      enrollInCourse: mockEnrollInCourse,
      isAuthenticated: false,
    });

    render(
      <MemoryRouter>
        <CourseDetail />
      </MemoryRouter>
    );

    const enrollButtons = screen.getAllByText('Enroll Now');
    fireEvent.click(enrollButtons[0]!);

    expect(mockNavigate).toHaveBeenCalledWith('/login');
    expect(mockEnrollInCourse).not.toHaveBeenCalled();
  });

  it('handles adding course to cart', () => {
    render(
      <MemoryRouter>
        <CourseDetail />
      </MemoryRouter>
    );

    const addToCartButtons = screen.getAllByText('Add to Cart');
    fireEvent.click(addToCartButtons[0]!);

    expect(mockAddToCart).toHaveBeenCalledWith(mockCourse);
  });

  it('shows "Go to Cart" if course is already in cart', () => {
    mockIsInCart.mockReturnValue(true);

    render(
      <MemoryRouter>
        <CourseDetail />
      </MemoryRouter>
    );

    expect(screen.getAllByText('Go to Cart').length).toBeGreaterThan(0);
  });

  it('shows "Go to Course" if user is already enrolled', () => {
    (useUserStore as any).mockReturnValue({
      enrolledCourses: ['1'],
      enrollInCourse: mockEnrollInCourse,
      isAuthenticated: true,
    });

    render(
      <MemoryRouter>
        <CourseDetail />
      </MemoryRouter>
    );

    expect(screen.getAllByText('Go to Course').length).toBeGreaterThan(0);
  });

  it('opens preview modal when clicking thumbnail', async () => {
    render(
      <MemoryRouter>
        <CourseDetail />
      </MemoryRouter>
    );

    const previewTriggers = screen.getAllByText('Preview this course');
    fireEvent.click(previewTriggers[0]!);

    expect(
      screen.getByText('Course Preview: React Basics')
    ).toBeInTheDocument();
  });

  it('renders lessons in curriculum', () => {
    render(
      <MemoryRouter>
        <CourseDetail />
      </MemoryRouter>
    );

    expect(screen.getByText('Introduction')).toBeInTheDocument();
    expect(screen.getByText('Components')).toBeInTheDocument();
  });

  it('navigates to learn page when lesson is clicked and user is enrolled', () => {
    (useUserStore as any).mockReturnValue({
      enrolledCourses: ['1'],
      enrollInCourse: mockEnrollInCourse,
      isAuthenticated: true,
    });
    render(
      <MemoryRouter>
        <CourseDetail />
      </MemoryRouter>
    );

    const lesson = screen.getByText('Introduction');
    fireEvent.click(lesson);
    expect(mockNavigate).toHaveBeenCalledWith('/courses/1/learn?lesson=l1');
  });

  it('renders correctly when no lessons are available', async () => {
    (useLessons as any).mockReturnValue({
      lessons: [],
      loading: false,
      error: null,
    });

    render(
      <MemoryRouter>
        <CourseDetail />
      </MemoryRouter>
    );

    const previewTriggers = screen.getAllByText('Preview this course');
    fireEvent.click(previewTriggers[0]!);

    expect(
      screen.getByText(/Preview video not available/i)
    ).toBeInTheDocument();
  });

  it('renders correctly when preview lesson has no videoUrl', async () => {
    (useLessons as any).mockReturnValue({
      lessons: [{ id: 'l1', courseId: '1', title: 'Lesson 1', videoUrl: '' }],
      loading: false,
      error: null,
    });

    render(
      <MemoryRouter>
        <CourseDetail />
      </MemoryRouter>
    );

    const previewTriggers = screen.getAllByText('Preview this course');
    fireEvent.click(previewTriggers[0]!);

    expect(
      screen.getByText(/Preview video not available/i)
    ).toBeInTheDocument();
  });

  it('renders free course correctly', async () => {
    (useCourse as any).mockReturnValue({
      course: { ...mockCourse, price: 0 },
      loading: false,
      error: null,
    });
    render(
      <MemoryRouter>
        <CourseDetail />
      </MemoryRouter>
    );
    expect(screen.getAllByText('Free').length).toBeGreaterThan(0);
  });

  it('handles "Go to Cart" button click', async () => {
    mockIsInCart.mockReturnValue(true);
    render(
      <MemoryRouter>
        <CourseDetail />
      </MemoryRouter>
    );
    const cartButtons = screen.getAllByText('Go to Cart');
    fireEvent.click(cartButtons[0]!);
    expect(mockNavigate).toHaveBeenCalledWith('/cart');
  });

  it('handles "Go to Course" button click', async () => {
    (useUserStore as any).mockReturnValue({
      enrolledCourses: ['1'],
      enrollInCourse: mockEnrollInCourse,
      isAuthenticated: true,
    });
    render(
      <MemoryRouter>
        <CourseDetail />
      </MemoryRouter>
    );
    const courseLink = screen
      .getAllByRole('link')
      .find((l) => l.getAttribute('href') === '/courses/1/learn');
    expect(courseLink).toBeDefined();
  });

  it('renders correctly when instructor or reviews are not found', async () => {
    (fetchInstructorById as any).mockResolvedValue(null);
    (fetchReviewsByCourse as any).mockResolvedValue([]);

    render(
      <MemoryRouter>
        <CourseDetail />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.queryByText('Instructor Expert')).not.toBeInTheDocument();
    });
  });

  it('handles instructor or reviews fetch failure', async () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    (fetchInstructorById as any).mockRejectedValue(
      new Error('Instructor fail')
    );
    (fetchReviewsByCourse as any).mockRejectedValue(new Error('Reviews fail'));

    render(
      <MemoryRouter>
        <CourseDetail />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(consoleSpy).toHaveBeenCalled();
    });
    consoleSpy.mockRestore();
  });
});
