import { render, screen } from '@testing-library/react';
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
    expect(screen.getByAltText('Jane Doe')).toHaveAttribute('src', 'https://example.com/jane.jpg');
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
    const userWithoutAvatar: User[] = [{
      id: 'u1',
      name: 'Jane Doe',
      email: 'jane@example.com',
      avatar: '',
      role: 'student',
      enrolledCourses: [],
      completedCourses: [],
      createdAt: '2022-01-01T00:00:00.000Z',
    }];
    render(<ReviewList reviews={mockReviews} users={userWithoutAvatar} />);
    
    expect(screen.getByText('J')).toBeInTheDocument();
  });
});
