import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';

import CartItem from '../CartItem';

describe('CartItem Component', () => {
  const mockCourse = {
    id: '1',
    title: 'Test Course',
    description: 'Test Description',
    thumbnail: 'thumb.jpg',
    price: 99.99,
    level: 'beginner' as const,
    duration: 120,
    instructorId: 'i1',
    categoryId: 'c1',
    rating: 4,
    reviewCount: 5,
    enrollmentCount: 10,
    isPublished: true,
    createdAt: '',
    tags: [],
    skills: [],
  };

  it('renders course information', () => {
    render(
      <MemoryRouter>
        <CartItem course={mockCourse} onRemove={() => {}} />
      </MemoryRouter>
    );

    expect(screen.getByText('Test Course')).toBeInTheDocument();
    expect(screen.getByText('$99.99')).toBeInTheDocument();
    expect(screen.getByText('2h')).toBeInTheDocument();
  });

  it('renders free course correctly', () => {
    render(
      <MemoryRouter>
        <CartItem course={{ ...mockCourse, price: 0 }} onRemove={() => {}} />
      </MemoryRouter>
    );
    expect(screen.getByText('Free')).toBeInTheDocument();
  });

  it('formats duration with minutes only', () => {
    render(
      <MemoryRouter>
        <CartItem
          course={{ ...mockCourse, duration: 45 }}
          onRemove={() => {}}
        />
      </MemoryRouter>
    );
    expect(screen.getByText('45m')).toBeInTheDocument();
  });

  it('formats duration with hours and minutes', () => {
    render(
      <MemoryRouter>
        <CartItem
          course={{ ...mockCourse, duration: 75 }}
          onRemove={() => {}}
        />
      </MemoryRouter>
    );
    expect(screen.getByText('1h 15m')).toBeInTheDocument();
  });

  it('calls onRemove when remove button is clicked', () => {
    const onRemove = vi.fn();
    render(
      <MemoryRouter>
        <CartItem course={mockCourse} onRemove={onRemove} />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByTitle(/remove from cart/i));
    expect(onRemove).toHaveBeenCalledWith('1');
  });
});
