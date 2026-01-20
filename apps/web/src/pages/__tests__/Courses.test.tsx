import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { fetchCategories } from '../../services/categoryService';
import { useCourseStore } from '../../store';
import Courses from '../Courses';

// Mock the store
vi.mock('../../store', () => ({
  useCourseStore: vi.fn(),
  useCartStore: vi.fn((fn) => {
    const mock = {
      addToCart: vi.fn(),
      isInCart: vi.fn(() => false),
    };
    return fn ? fn(mock) : mock;
  }),
}));

// Mock the category service
vi.mock('../../services/categoryService', () => ({
  fetchCategories: vi.fn(),
}));

// Mock useSearchParams
const mockSetSearchParams = vi.fn((updater) => {
  if (typeof updater === 'function') {
    updater(new URLSearchParams());
  }
});
let mockSearchParams = new URLSearchParams();

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useSearchParams: () => [mockSearchParams, mockSetSearchParams],
  };
});

describe('Courses Page', () => {
  const mockCourses = [
    {
      id: '1',
      title: 'React Basics',
      description: 'Learn React from scratch',
      thumbnail: 'thumb1.jpg',
      price: 0,
      level: 'beginner' as const,
      duration: 120,
      instructorId: 'inst1',
      categoryId: 'cat1',
      rating: 4.8,
      reviewCount: 150,
      enrollmentCount: 2000,
      isPublished: true,
      createdAt: '2023-01-01T00:00:00.000Z',
      tags: ['react'],
      skills: ['react'],
    },
    {
      id: '2',
      title: 'Advanced TypeScript',
      description: 'Deep dive into TS',
      thumbnail: 'thumb2.jpg',
      price: 49.99,
      level: 'advanced' as const,
      duration: 180,
      instructorId: 'inst2',
      categoryId: 'cat2',
      rating: 4.9,
      reviewCount: 80,
      enrollmentCount: 1200,
      isPublished: true,
      createdAt: '2023-02-01T00:00:00.000Z',
      tags: ['typescript'],
      skills: ['typescript'],
    },
    {
      id: '3',
      title: 'Zustand Mastery',
      description: 'State management',
      thumbnail: 'thumb3.jpg',
      price: 19.99,
      level: 'intermediate' as const,
      duration: 60,
      instructorId: 'inst1',
      categoryId: 'cat1',
      rating: 4.5,
      reviewCount: 50,
      enrollmentCount: 500,
      isPublished: true,
      createdAt: '2023-03-01T00:00:00.000Z',
      tags: ['zustand'],
      skills: ['zustand'],
    },
  ];

  const mockCategories = [
    {
      id: 'cat1',
      name: 'Web Development',
      slug: 'web-dev',
      icon: 'Code',
      color: 'blue',
      description: 'Web dev',
      courseCount: 1,
    },
    {
      id: 'cat2',
      name: 'Mobile Development',
      slug: 'mobile-dev',
      icon: 'Smartphone',
      color: 'green',
      description: 'Mobile dev',
      courseCount: 1,
    },
  ];

  const mockSetFilters = vi.fn();
  const mockSetSearchQuery = vi.fn();
  const mockLoadCourses = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    mockSearchParams = new URLSearchParams();

    (useCourseStore as any).mockReturnValue({
      courses: mockCourses,
      isLoading: false,
      initialized: true,
      loadCourses: mockLoadCourses,
      searchQuery: '',
      setSearchQuery: mockSetSearchQuery,
      filters: {
        categoryId: null,
        level: null,
        rating: null,
        priceRange: null,
        priceTypes: [],
      },
      setFilters: mockSetFilters,
    });

    (fetchCategories as any).mockResolvedValue(mockCategories);
  });

  it('renders the courses page with initial state', async () => {
    render(
      <MemoryRouter>
        <Courses />
      </MemoryRouter>
    );

    expect(screen.getByText('Explore Courses')).toBeInTheDocument();
    expect(screen.getByText('React Basics')).toBeInTheDocument();
    expect(screen.getByText('Advanced TypeScript')).toBeInTheDocument();
    expect(mockLoadCourses).toHaveBeenCalled();
  });

  it('filters courses by level', () => {
    (useCourseStore as any).mockReturnValue({
      courses: mockCourses,
      isLoading: false,
      initialized: true,
      loadCourses: mockLoadCourses,
      searchQuery: '',
      setSearchQuery: mockSetSearchQuery,
      filters: { level: 'beginner', priceTypes: [] },
      setFilters: mockSetFilters,
    });

    render(
      <MemoryRouter>
        <Courses />
      </MemoryRouter>
    );

    expect(screen.getByText('React Basics')).toBeInTheDocument();
    expect(screen.queryByText('Advanced TypeScript')).not.toBeInTheDocument();
  });

  it('filters courses by rating', () => {
    (useCourseStore as any).mockReturnValue({
      courses: mockCourses,
      isLoading: false,
      initialized: true,
      loadCourses: mockLoadCourses,
      searchQuery: '',
      setSearchQuery: mockSetSearchQuery,
      filters: { rating: 4.9, priceTypes: [] },
      setFilters: mockSetFilters,
    });

    render(
      <MemoryRouter>
        <Courses />
      </MemoryRouter>
    );

    expect(screen.getByText('Advanced TypeScript')).toBeInTheDocument();
    expect(screen.queryByText('React Basics')).not.toBeInTheDocument();
  });

  it('shows loading skeletons when isLoading is true', () => {
    (useCourseStore as any).mockReturnValue({
      courses: [],
      isLoading: true,
      initialized: false,
      loadCourses: mockLoadCourses,
      searchQuery: '',
      setSearchQuery: mockSetSearchQuery,
      filters: { priceTypes: [] },
      setFilters: mockSetFilters,
    });

    render(
      <MemoryRouter>
        <Courses />
      </MemoryRouter>
    );

    // Should show skeletons (which contain shimmers)
    const skeletons = document.querySelectorAll('.bg-neutral-200'); // Base skeleton color
    expect(skeletons.length).toBeGreaterThan(0);
  });

  it('filters courses by search query', async () => {
    (useCourseStore as any).mockReturnValue({
      courses: mockCourses,
      isLoading: false,
      initialized: true,
      loadCourses: mockLoadCourses,
      searchQuery: 'React',
      setSearchQuery: mockSetSearchQuery,
      filters: { priceTypes: [] },
      setFilters: mockSetFilters,
    });

    render(
      <MemoryRouter>
        <Courses />
      </MemoryRouter>
    );

    expect(screen.getByText('React Basics')).toBeInTheDocument();
    expect(screen.queryByText('Advanced TypeScript')).not.toBeInTheDocument();
  });

  it('shows empty state when no courses match filters', () => {
    (useCourseStore as any).mockReturnValue({
      courses: mockCourses,
      isLoading: false,
      initialized: true,
      loadCourses: mockLoadCourses,
      searchQuery: 'Non-existent',
      setSearchQuery: mockSetSearchQuery,
      filters: { priceTypes: [] },
      setFilters: mockSetFilters,
    });

    render(
      <MemoryRouter>
        <Courses />
      </MemoryRouter>
    );

    expect(screen.getByText('No courses found')).toBeInTheDocument();
  });

  it('clears all filters when "Clear all filters" is clicked', () => {
    (useCourseStore as any).mockReturnValue({
      courses: mockCourses,
      isLoading: false,
      initialized: true,
      loadCourses: mockLoadCourses,
      searchQuery: 'React',
      setSearchQuery: mockSetSearchQuery,
      filters: { categoryId: 'cat1', priceTypes: [] },
      setFilters: mockSetFilters,
    });

    render(
      <MemoryRouter>
        <Courses />
      </MemoryRouter>
    );

    // Initial check (only React Basics should be visible)
    expect(screen.getByText('React Basics')).toBeInTheDocument();
    expect(screen.queryByText('Advanced TypeScript')).not.toBeInTheDocument();

    // In search bar we search for something that doesn't exist to show empty state
    (useCourseStore as any).mockReturnValue({
      courses: mockCourses,
      isLoading: false,
      initialized: true,
      loadCourses: mockLoadCourses,
      searchQuery: 'SomethingThatDoesNotExist',
      setSearchQuery: mockSetSearchQuery,
      filters: { categoryId: 'cat1', priceTypes: [] },
      setFilters: mockSetFilters,
    });

    render(
      <MemoryRouter>
        <Courses />
      </MemoryRouter>
    );

    const clearButton = screen.getByText('Clear all filters');
    fireEvent.click(clearButton);

    expect(mockSetFilters).toHaveBeenCalledWith({
      categoryId: null,
      level: null,
      rating: null,
      priceRange: null,
      priceTypes: [],
    });
    expect(mockSetSearchQuery).toHaveBeenCalledWith('');
  });

  it('syncs categoryId from URL to store', () => {
    mockSearchParams = new URLSearchParams('categoryId=cat2');

    render(
      <MemoryRouter>
        <Courses />
      </MemoryRouter>
    );

    expect(mockSetFilters).toHaveBeenCalledWith({ categoryId: 'cat2' });
  });

  it('updates URL when filters change in store', () => {
    const { rerender } = render(
      <MemoryRouter>
        <Courses />
      </MemoryRouter>
    );

    (useCourseStore as any).mockReturnValue({
      courses: mockCourses,
      isLoading: false,
      initialized: true,
      loadCourses: mockLoadCourses,
      searchQuery: '',
      setSearchQuery: mockSetSearchQuery,
      filters: { categoryId: 'cat1', priceTypes: [] },
      setFilters: mockSetFilters,
    });

    rerender(
      <MemoryRouter>
        <Courses />
      </MemoryRouter>
    );

    expect(mockSetSearchParams).toHaveBeenCalled();
  });

  it('handles sort changes', () => {
    render(
      <MemoryRouter>
        <Courses />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole('button', { name: /most popular/i }));
    fireEvent.click(screen.getByRole('menuitem', { name: /newest/i }));

    expect(screen.getByRole('button', { name: /newest/i })).toBeInTheDocument();
  });

  it('handles rating sort', () => {
    render(
      <MemoryRouter>
        <Courses />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole('button', { name: /most popular/i }));
    fireEvent.click(screen.getByRole('menuitem', { name: /highest rated/i }));

    expect(
      screen.getByRole('button', { name: /highest rated/i })
    ).toBeInTheDocument();
  });

  it('handles price asc sort', () => {
    render(
      <MemoryRouter>
        <Courses />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole('button', { name: /most popular/i }));
    fireEvent.click(
      screen.getByRole('menuitem', { name: /price: low to high/i })
    );

    expect(
      screen.getByRole('button', { name: /price: low to high/i })
    ).toBeInTheDocument();
  });

  it('handles price desc sort', () => {
    render(
      <MemoryRouter>
        <Courses />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole('button', { name: /most popular/i }));
    fireEvent.click(
      screen.getByRole('menuitem', { name: /price: high to low/i })
    );

    expect(
      screen.getByRole('button', { name: /price: high to low/i })
    ).toBeInTheDocument();
  });

  it('handles search query changes', () => {
    render(
      <MemoryRouter>
        <Courses />
      </MemoryRouter>
    );

    const searchInput = screen.getByPlaceholderText(/search/i);
    fireEvent.change(searchInput, { target: { value: 'New Search' } });

    // SearchBar triggers onSearch on submit
    fireEvent.submit(searchInput.closest('form')!);

    expect(mockSetSearchQuery).toHaveBeenCalledWith('New Search');
  });

  it('handles rating filter change', () => {
    render(
      <MemoryRouter>
        <Courses />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByText('Ratings'));
    fireEvent.click(screen.getByText('4.5+ Stars'));

    expect(mockSetFilters).toHaveBeenCalledWith(
      expect.objectContaining({ rating: 4.5 })
    );
  });

  it('filters courses by price type', () => {
    (useCourseStore as any).mockReturnValue({
      courses: mockCourses,
      isLoading: false,
      initialized: true,
      loadCourses: mockLoadCourses,
      searchQuery: '',
      setSearchQuery: mockSetSearchQuery,
      filters: { priceTypes: ['free'] },
      setFilters: mockSetFilters,
    });

    render(
      <MemoryRouter>
        <Courses />
      </MemoryRouter>
    );

    expect(screen.getByText('React Basics')).toBeInTheDocument();
    expect(screen.queryByText('Advanced TypeScript')).not.toBeInTheDocument();
  });

  it('handles level filter change', () => {
    render(
      <MemoryRouter>
        <Courses />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByText('Level'));
    fireEvent.click(screen.getByText('Beginner'));

    expect(mockSetFilters).toHaveBeenCalledWith(
      expect.objectContaining({ level: 'beginner' })
    );
  });
});
