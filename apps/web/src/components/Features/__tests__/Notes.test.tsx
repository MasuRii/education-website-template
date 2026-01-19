import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { useNotesStore } from '../../../store/useNotesStore';
import Notes from '../Notes';

vi.mock('../../../store/useNotesStore', () => ({
  useNotesStore: vi.fn(),
}));

describe('Notes Component', () => {
  const mockNotes = [
    {
      id: '1',
      courseId: 'c1',
      lessonId: 'l1',
      content: 'Note 1',
      createdAt: Date.now(),
      updatedAt: Date.now(),
    },
  ];

  it('renders correctly', () => {
    (useNotesStore as any).mockReturnValue({
      notes: mockNotes,
      addNote: vi.fn(),
      updateNote: vi.fn(),
      deleteNote: vi.fn(),
    });

    render(<Notes courseId="c1" lessonId="l1" />);
    expect(screen.getByText('Your Notes')).toBeInTheDocument();
    expect(screen.getByText('Note 1')).toBeInTheDocument();
  });

  it('handles adding a note', () => {
    const addNote = vi.fn();
    (useNotesStore as any).mockReturnValue({
      notes: [],
      addNote,
      updateNote: vi.fn(),
      deleteNote: vi.fn(),
    });

    render(<Notes courseId="c1" lessonId="l1" />);

    fireEvent.click(screen.getByText('Add Note'));
    const textarea = screen.getByPlaceholderText(/type your note here/i);
    fireEvent.change(textarea, { target: { value: 'New Note' } });
    fireEvent.click(screen.getByText('Save Note'));

    expect(addNote).toHaveBeenCalledWith('c1', 'l1', 'New Note');
  });

  it('handles editing a note', () => {
    const updateNote = vi.fn();
    (useNotesStore as any).mockReturnValue({
      notes: mockNotes,
      addNote: vi.fn(),
      updateNote,
      deleteNote: vi.fn(),
    });

    render(<Notes courseId="c1" lessonId="l1" />);

    fireEvent.click(screen.getByTitle('Edit note'));
    const textarea = screen.getByDisplayValue('Note 1');
    fireEvent.change(textarea, { target: { value: 'Updated Note' } });
    fireEvent.click(screen.getByText('Update'));

    expect(updateNote).toHaveBeenCalledWith('1', 'Updated Note');
  });

  it('handles deleting a note', () => {
    const deleteNote = vi.fn();
    (useNotesStore as any).mockReturnValue({
      notes: mockNotes,
      addNote: vi.fn(),
      updateNote: vi.fn(),
      deleteNote,
    });

    render(<Notes courseId="c1" lessonId="l1" />);

    fireEvent.click(screen.getByTitle('Delete note'));
    expect(deleteNote).toHaveBeenCalledWith('1');
  });

  it('shows empty state when no notes', () => {
    (useNotesStore as any).mockReturnValue({
      notes: [],
      addNote: vi.fn(),
      updateNote: vi.fn(),
      deleteNote: vi.fn(),
    });

    render(<Notes courseId="c1" lessonId="l1" />);
    expect(
      screen.getByText(/no notes for this lesson yet/i)
    ).toBeInTheDocument();
  });
});
