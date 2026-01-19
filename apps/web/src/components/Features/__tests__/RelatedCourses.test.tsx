import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { fetchCourses } from '../../../services/courseService';
import RelatedCourses from '../RelatedCourses';

vi.mock('../../../services/courseService', () => ({
  fetchCourses: vi.fn(),
}));

describe('RelatedCourses Component', () => {
  const mockCourses = [
    {
      id: '1',
      title: 'Course 1',
      categoryId: 'cat1',
      thumbnail: '',
      price: 10,
      rating: 4,
      reviewCount: 5,
      enrollmentCount: 100,
      level: 'beginner',
      duration: 60,
      instructorId: 'i1',
      isPublished: true,
      createdAt: '',
      tags: [],
      skills: [],
    },
    {
      id: '2',
      title: 'Course 2',
      categoryId: 'cat1',
      thumbnail: '',
      price: 20,
      rating: 4.5,
      reviewCount: 10,
      enrollmentCount: 200,
      level: 'beginner',
      duration: 120,
      instructorId: 'i2',
      isPublished: true,
      createdAt: '',
      tags: [],
      skills: [],
    },
    {
      id: '3',
      title: 'Course 3',
      categoryId: 'cat2',
      thumbnail: '',
      price: 30,
      rating: 5,
      reviewCount: 15,
      enrollmentCount: 300,
      level: 'advanced',
      duration: 180,
      instructorId: 'i3',
      isPublished: true,
      createdAt: '',
      tags: [],
      skills: [],
    },
  ];

  beforeEach(() => {
    vi.clearAllMocks();
    (fetchCourses as any).mockResolvedValue(mockCourses);
  });

  it('renders loading state initially', () => {
    render(
      <MemoryRouter>
        <RelatedCourses currentCourseId="1" categoryId="cat1" />
      </MemoryRouter>
    );
    expect(screen.getByText('Related Courses')).toBeInTheDocument();
    expect(document.querySelectorAll('.animate-pulse').length).toBeGreaterThan(
      0
    );
  });

  it('renders related courses correctly', async () => {
    render(
      <MemoryRouter>
        <RelatedCourses currentCourseId="1" categoryId="cat1" />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('Course 2')).toBeInTheDocument();
    });
    expect(screen.queryByText('Course 1')).not.toBeInTheDocument();
    expect(screen.queryByText('Course 3')).not.toBeInTheDocument();
  });

  it('returns null if no related courses found', async () => {
    render(
      <MemoryRouter>
        <RelatedCourses currentCourseId="3" categoryId="cat2" />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.queryByText('Related Courses')).not.toBeInTheDocument();
    });
  });

  it('handles error when fetching courses', async () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    (fetchCourses as any).mockRejectedValue(new Error('Fetch failed'));

    render(
      <MemoryRouter>
        <RelatedCourses currentCourseId="1" categoryId="cat1" />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(consoleSpy).toHaveBeenCalled();
    });
    consoleSpy.mockRestore();
  });
});
