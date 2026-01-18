import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { useProgressStore } from '../../../store/useProgressStore';
import { Lesson } from '../../../types';
import LessonSidebar from '../LessonSidebar';

vi.mock('../../../store/useProgressStore', () => ({
  useProgressStore: vi.fn(),
}));

const mockLessons: Lesson[] = [
  {
    id: 'l1',
    courseId: 'c1',
    title: 'Lesson 1',
    duration: 10,
    order: 1,
    type: 'video',
    content: '',
    videoUrl: '',
  },
  {
    id: 'l2',
    courseId: 'c1',
    title: 'Lesson 2',
    duration: 20,
    order: 2,
    type: 'text',
    content: '',
    videoUrl: '',
  },
];

describe('LessonSidebar Component', () => {
  it('renders correctly', () => {
    (useProgressStore as any).mockReturnValue({
      isLessonCompleted: vi.fn().mockReturnValue(false),
      getCourseProgress: vi.fn().mockReturnValue(50),
    });

    render(
      <LessonSidebar
        courseId="c1"
        lessons={mockLessons}
        isOpen={true}
        onSelectLesson={() => {}}
      />
    );

    expect(screen.getByText('Course Content')).toBeInTheDocument();
    expect(screen.getByText('50% Complete')).toBeInTheDocument();
    expect(screen.getByText('1. Lesson 1')).toBeInTheDocument();
    expect(screen.getByText('2. Lesson 2')).toBeInTheDocument();
  });

  it('calls onSelectLesson when a lesson is clicked', () => {
    const onSelectLesson = vi.fn();
    (useProgressStore as any).mockReturnValue({
      isLessonCompleted: vi.fn().mockReturnValue(false),
      getCourseProgress: vi.fn().mockReturnValue(0),
    });

    render(
      <LessonSidebar
        courseId="c1"
        lessons={mockLessons}
        isOpen={true}
        onSelectLesson={onSelectLesson}
      />
    );

    fireEvent.click(screen.getByText('1. Lesson 1'));
    expect(onSelectLesson).toHaveBeenCalledWith('l1');
  });

  it('shows checkmark for completed lessons', () => {
    (useProgressStore as any).mockReturnValue({
      isLessonCompleted: vi.fn((courseId, lessonId) => lessonId === 'l1'),
      getCourseProgress: vi.fn().mockReturnValue(50),
    });

    const { container } = render(
      <LessonSidebar
        courseId="c1"
        lessons={mockLessons}
        isOpen={true}
        onSelectLesson={() => {}}
      />
    );

    // CheckCircle icon has class text-green-500
    expect(container.querySelector('.text-green-500')).toBeInTheDocument();
  });

  it('handles isOpen prop correctly', () => {
    (useProgressStore as any).mockReturnValue({
      isLessonCompleted: vi.fn().mockReturnValue(false),
      getCourseProgress: vi.fn().mockReturnValue(0),
    });

    const { container, rerender } = render(
      <LessonSidebar
        courseId="c1"
        lessons={mockLessons}
        isOpen={true}
        onSelectLesson={() => {}}
      />
    );

    expect(container.firstChild).toHaveClass('translate-x-0');

    rerender(
      <LessonSidebar
        courseId="c1"
        lessons={mockLessons}
        isOpen={false}
        onSelectLesson={() => {}}
      />
    );

    expect(container.firstChild).toHaveClass('translate-x-full');
  });
});
