import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { fetchCategories } from '../../services/categoryService';
import { useCourseStore } from '../../store';
import Courses from '../Courses';

// Mock the store
vi.mock('../../store', () => ({
  useCourseStore: vi.fn(),
}));

// Mock the category service
vi.mock('../../services/categoryService', () => ({
  fetchCategories: vi.fn(),
}));

// Mock useSearchParams
const mockSetSearchParams = vi.fn();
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
  ];

  const mockCategories = [
    { id: 'cat1', name: 'Web Development', slug: 'web-dev', icon: 'Code', color: 'blue', description: 'Web dev', courseCount: 1 },
    { id: 'cat2', name: 'Mobile Development', slug: 'mobile-dev', icon: 'Smartphone', color: 'green', description: 'Mobile dev', courseCount: 1 },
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
      loadCourses: mockLoadCourses,
      searchQuery: '',
      setSearchQuery: mockSetSearchQuery,
      filters: {
        categoryId: null,
        level: null,
        rating: null,
        priceRange: null,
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

  it('shows loading skeletons when isLoading is true', () => {
    (useCourseStore as any).mockReturnValue({
      courses: [],
      isLoading: true,
      loadCourses: mockLoadCourses,
      searchQuery: '',
      setSearchQuery: mockSetSearchQuery,
      filters: {},
      setFilters: mockSetFilters,
    });

    render(
      <MemoryRouter>
        <Courses />
      </MemoryRouter>
    );

    const skeletons = document.querySelectorAll('.animate-pulse');
    expect(skeletons.length).toBeGreaterThan(0);
  });

  it('filters courses by search query', async () => {
    (useCourseStore as any).mockReturnValue({
      courses: mockCourses,
      isLoading: false,
      loadCourses: mockLoadCourses,
      searchQuery: 'React',
      setSearchQuery: mockSetSearchQuery,
      filters: {},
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
      loadCourses: mockLoadCourses,
      searchQuery: 'Non-existent',
      setSearchQuery: mockSetSearchQuery,
      filters: {},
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
      loadCourses: mockLoadCourses,
      searchQuery: 'React',
      setSearchQuery: mockSetSearchQuery,
      filters: { categoryId: 'cat1' },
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
      loadCourses: mockLoadCourses,
      searchQuery: 'SomethingThatDoesNotExist',
      setSearchQuery: mockSetSearchQuery,
      filters: { categoryId: 'cat1' },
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
});
