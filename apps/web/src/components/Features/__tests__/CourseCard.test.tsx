import { render, screen } from '@testing-library/react';
import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';

import { Course } from '../../../types';
import CourseCard from '../CourseCard';

const mockCourse: Course = {
  id: '1',
  title: 'Test Course',
  description: 'Test Description',
  thumbnail: 'test.jpg',
  price: 9.99,
  level: 'beginner',
  duration: 120,
  instructorId: 'inst-1',
  categoryId: 'cat-1',
  rating: 4.5,
  reviewCount: 100,
  enrollmentCount: 500,
  isPublished: true,
  createdAt: '2026-01-18',
  tags: ['React', 'Web Dev'],
  skills: ['React Hooks'],
};

const renderWithRouter = (ui: React.ReactElement) => {
  return render(ui, { wrapper: MemoryRouter });
};

describe('CourseCard', () => {
  it('renders vertical course card correctly', () => {
    renderWithRouter(<CourseCard course={mockCourse} />);
    
    expect(screen.getByText(mockCourse.title)).toBeInTheDocument();
    expect(screen.getByText(mockCourse.tags[0] as string)).toBeInTheDocument();
    expect(screen.getByText('beginner')).toBeInTheDocument();
    expect(screen.getByText('2h')).toBeInTheDocument();
    expect(screen.getByText('500')).toBeInTheDocument();
    expect(screen.getByText('$9.99')).toBeInTheDocument();
  });

  it('renders horizontal course card correctly', () => {
    renderWithRouter(<CourseCard course={mockCourse} horizontal />);
    
    expect(screen.getByText(mockCourse.title)).toBeInTheDocument();
    expect(screen.getByText(mockCourse.description)).toBeInTheDocument();
    expect(screen.getByText('2h')).toBeInTheDocument();
    expect(screen.getByText('500 students')).toBeInTheDocument();
    expect(screen.getByText('$9.99')).toBeInTheDocument();
    expect(screen.getByText('View Details')).toBeInTheDocument();
  });

  it('renders "Free" when price is 0', () => {
    const freeCourse = { ...mockCourse, price: 0 };
    renderWithRouter(<CourseCard course={freeCourse} />);
    expect(screen.getByText('Free')).toBeInTheDocument();
  });

  it('renders progress bar and "Continue Learning" when progress is provided', () => {
    renderWithRouter(<CourseCard course={mockCourse} progress={45} />);
    
    expect(screen.getByRole('progressbar')).toBeInTheDocument();
    expect(screen.getByText('45%')).toBeInTheDocument();
    expect(screen.getByText('Continue Learning')).toBeInTheDocument();
  });

  it('applies custom className', () => {
    const { container } = renderWithRouter(
      <CourseCard course={mockCourse} className="custom-class" />
    );
    expect(container.firstChild).toHaveClass('custom-class');
  });

  it('formats duration correctly (minutes only)', () => {
    const shortCourse = { ...mockCourse, duration: 45 };
    renderWithRouter(<CourseCard course={shortCourse} />);
    expect(screen.getByText('45m')).toBeInTheDocument();
  });

  it('formats duration correctly (hours and minutes)', () => {
    const mixedCourse = { ...mockCourse, duration: 150 }; // 2h 30m
    renderWithRouter(<CourseCard course={mixedCourse} />);
    expect(screen.getByText('2h 30m')).toBeInTheDocument();
  });

  it('renders "Course" when tags are empty', () => {
    const noTagsCourse = { ...mockCourse, tags: [] };
    renderWithRouter(<CourseCard course={noTagsCourse} />);
    expect(screen.getByText('Course')).toBeInTheDocument();
  });

  it('renders "Free" in horizontal mode when price is 0', () => {
    const freeCourse = { ...mockCourse, price: 0 };
    renderWithRouter(<CourseCard course={freeCourse} horizontal />);
    expect(screen.getByText('Free')).toBeInTheDocument();
  });
});
