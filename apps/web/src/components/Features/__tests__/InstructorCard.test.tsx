import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';

import { Instructor } from '../../../types';
import InstructorCard from '../InstructorCard';

const mockInstructor: Instructor = {
  id: '1',
  name: 'John Doe',
  avatar: 'https://example.com/avatar.jpg',
  bio: 'Experienced web developer and teacher.',
  expertise: ['Web Development', 'React', 'TypeScript'],
  socialLinks: {
    linkedin: 'https://linkedin.com/in/johndoe',
    twitter: 'https://twitter.com/johndoe',
    youtube: 'https://youtube.com/johndoe',
  },
  courseCount: 5,
  studentCount: 1500,
  rating: 4.8,
  joinedAt: '2023-01-01',
};

describe('InstructorCard Component', () => {
  it('renders vertical layout correctly', () => {
    render(
      <MemoryRouter>
        <InstructorCard instructor={mockInstructor} horizontal={false} />
      </MemoryRouter>
    );

    expect(screen.getByText('John Doe')).toBeInTheDocument();
    expect(
      screen.getByText('Experienced web developer and teacher.')
    ).toBeInTheDocument();
    expect(screen.getByText('5')).toBeInTheDocument();
    expect(screen.getByText('1.5k')).toBeInTheDocument(); // 1500 -> 1.5k
    expect(screen.getByAltText('John Doe')).toHaveAttribute(
      'src',
      'https://example.com/avatar.jpg'
    );
  });

  it('renders horizontal layout correctly', () => {
    render(
      <MemoryRouter>
        <InstructorCard instructor={mockInstructor} horizontal={true} />
      </MemoryRouter>
    );

    expect(screen.getByText('John Doe')).toBeInTheDocument();
    expect(screen.getByText('5 Courses')).toBeInTheDocument();
    expect(screen.getByText('1,500 Students')).toBeInTheDocument();
    expect(screen.getByText('Web Development')).toBeInTheDocument();
  });

  it('renders social links correctly', () => {
    render(
      <MemoryRouter>
        <InstructorCard instructor={mockInstructor} />
      </MemoryRouter>
    );

    const links = screen.getAllByRole('link');
    const linkedinLink = links.find(
      (l) => l.getAttribute('href') === 'https://linkedin.com/in/johndoe'
    );
    expect(linkedinLink).toBeInTheDocument();
    expect(linkedinLink).toHaveAttribute('target', '_blank');
  });

  it('handles small student counts without k suffix', () => {
    const instructorWithFewStudents = { ...mockInstructor, studentCount: 500 };
    render(
      <MemoryRouter>
        <InstructorCard instructor={instructorWithFewStudents} />
      </MemoryRouter>
    );
    expect(screen.getByText('500')).toBeInTheDocument();
  });
});
