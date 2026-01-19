import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { Lesson } from '../../../types';
import CurriculumList from '../CurriculumList';

const mockLessons: Lesson[] = [
  {
    id: 'l1',
    courseId: 'c1',
    title: 'Introduction',
    duration: 5,
    order: 1,
    type: 'video',
    content: 'Intro content',
    videoUrl: 'https://youtube.com/embed/1',
  },
  {
    id: 'l2',
    courseId: 'c1',
    title: 'Quiz 1',
    duration: 10,
    order: 2,
    type: 'quiz',
    content: 'Quiz content',
    videoUrl: '',
  },
  {
    id: 'l3',
    courseId: 'c1',
    title: 'Text Lesson',
    duration: 15,
    order: 3,
    type: 'text',
    content: 'Text content',
    videoUrl: '',
  },
];

describe('CurriculumList Component', () => {
  it('renders lessons correctly', () => {
    render(<CurriculumList lessons={mockLessons} />);

    expect(screen.getByText('Introduction')).toBeInTheDocument();
    expect(screen.getByText('Quiz 1')).toBeInTheDocument();
    expect(screen.getByText('Text Lesson')).toBeInTheDocument();
    expect(screen.getByText('5 min')).toBeInTheDocument();
  });

  it('handles lesson click', () => {
    const onLessonClick = vi.fn();
    render(
      <CurriculumList lessons={mockLessons} onLessonClick={onLessonClick} />
    );

    fireEvent.click(screen.getByText('Introduction'));
    expect(onLessonClick).toHaveBeenCalledWith(mockLessons[0]);
  });

  it('shows active lesson state', () => {
    render(<CurriculumList lessons={mockLessons} activeLessonId="l1" />);

    expect(screen.getByText('Playing')).toBeInTheDocument();
    expect(screen.getByText('Introduction').closest('button')).toHaveClass(
      'bg-primary-50'
    );
  });

  it('respects the isLocked prop', () => {
    const onLessonClick = vi.fn();
    render(
      <CurriculumList
        lessons={mockLessons}
        isLocked={true}
        onLessonClick={onLessonClick}
      />
    );

    const lessonButton = screen.getByText('Introduction').closest('button')!;
    expect(lessonButton).toBeDisabled();

    fireEvent.click(lessonButton);
    expect(onLessonClick).not.toHaveBeenCalled();
  });

  it('shows empty state when no lessons', () => {
    render(<CurriculumList lessons={[]} />);
    expect(screen.getByText(/no lessons available/i)).toBeInTheDocument();
  });
});
