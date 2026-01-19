import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Review, User } from '../../../types';
import ReviewList from '../ReviewList';

const mockReviews: Review[] = [
  {
    id: 'r1',
    userId: 'u1',
    courseId: 'c1',
    rating: 5,
    comment: 'Great course!',
    helpful: 10,
    createdAt: '2023-01-01T00:00:00.000Z',
  },
];

const mockUsers: User[] = [
  {
    id: 'u1',
    name: 'Jane Doe',
    email: 'jane@example.com',
    avatar: 'https://example.com/jane.jpg',
    role: 'student',
    enrolledCourses: [],
    completedCourses: [],
    createdAt: '2022-01-01T00:00:00.000Z',
  },
];

describe('ReviewList Component', () => {
  it('renders reviews correctly with user data', () => {
    render(<ReviewList reviews={mockReviews} users={mockUsers} />);

    expect(screen.getByText('Jane Doe')).toBeInTheDocument();
    expect(screen.getByText('Great course!')).toBeInTheDocument();
    expect(screen.getByText(/helpful \(10\)/i)).toBeInTheDocument();
    expect(screen.getByAltText('Jane Doe')).toHaveAttribute(
      'src',
      'https://example.com/jane.jpg'
    );
  });

  it('renders reviews with anonymous user if user data is missing', () => {
    render(<ReviewList reviews={mockReviews} users={[]} />);

    expect(screen.getByText('Anonymous User')).toBeInTheDocument();
    expect(screen.getByText('Great course!')).toBeInTheDocument();
  });

  it('shows empty state when no reviews', () => {
    render(<ReviewList reviews={[]} />);
    expect(screen.getByText(/no reviews yet/i)).toBeInTheDocument();
  });

  it('renders user initials when avatar is missing', () => {
    const userWithoutAvatar: User[] = [
      {
        id: 'u1',
        name: 'Jane Doe',
        email: 'jane@example.com',
        avatar: '',
        role: 'student',
        enrolledCourses: [],
        completedCourses: [],
        createdAt: '2022-01-01T00:00:00.000Z',
      },
    ];
    render(<ReviewList reviews={mockReviews} users={userWithoutAvatar} />);

    expect(screen.getByText('J')).toBeInTheDocument();
  });

  it('handles load more reviews', () => {
    const manyReviews: Review[] = Array.from({ length: 12 }, (_, i) => ({
      id: `r${i}`,
      userId: `u${i}`,
      courseId: 'c1',
      rating: 5,
      comment: `Comment ${i}`,
      helpful: 0,
      createdAt: new Date().toISOString(),
    }));

    render(<ReviewList reviews={manyReviews} />);

    // Initially shows 5 reviews
    expect(screen.getAllByRole('heading', { level: 4 })).toHaveLength(5);

    const loadMoreButton = screen.getByText(/load more reviews/i);
    expect(loadMoreButton).toBeInTheDocument();

    fireEvent.click(loadMoreButton);

    // Shows 10 reviews after click
    expect(screen.getAllByRole('heading', { level: 4 })).toHaveLength(10);

    fireEvent.click(loadMoreButton);

    // Shows all 12 reviews
    expect(screen.getAllByRole('heading', { level: 4 })).toHaveLength(12);
    expect(screen.queryByText(/load more reviews/i)).not.toBeInTheDocument();
  });
});
