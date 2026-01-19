import { beforeEach, describe, expect, it, vi } from 'vitest';

import { useNotesStore } from '../useNotesStore';

describe('useNotesStore', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-01-01T00:00:00Z'));
    // Reset store state
    useNotesStore.setState({
      notes: [],
    });
  });

  it('should initialize with empty notes', () => {
    const state = useNotesStore.getState();
    expect(state.notes).toEqual([]);
  });

  describe('addNote', () => {
    it('should add a new note', () => {
      const courseId = 'course-1';
      const lessonId = 'lesson-1';
      const content = 'Test note content';

      useNotesStore.getState().addNote(courseId, lessonId, content);

      const state = useNotesStore.getState();
      expect(state.notes).toHaveLength(1);
      const note = state.notes[0]!;
      expect(note).toMatchObject({
        courseId,
        lessonId,
        content,
      });
      expect(note.id).toBeDefined();
      expect(note.createdAt).toBeDefined();
      expect(note.updatedAt).toBeDefined();
    });

    it('should add notes to the beginning of the list', () => {
      useNotesStore.getState().addNote('c1', 'l1', 'Note 1');
      vi.advanceTimersByTime(1000);
      useNotesStore.getState().addNote('c1', 'l1', 'Note 2');

      const state = useNotesStore.getState();
      expect(state.notes).toHaveLength(2);
      expect(state.notes[0]!.content).toBe('Note 2');
      expect(state.notes[1]!.content).toBe('Note 1');
    });
  });

  describe('updateNote', () => {
    it('should update an existing note', () => {
      useNotesStore.getState().addNote('c1', 'l1', 'Original Content');
      const createdAt = useNotesStore.getState().notes[0]!.createdAt;

      vi.advanceTimersByTime(1000);

      const noteId = useNotesStore.getState().notes[0]!.id;
      const newContent = 'Updated Content';

      useNotesStore.getState().updateNote(noteId, newContent);

      const state = useNotesStore.getState();
      const note = state.notes[0]!;
      expect(note.content).toBe(newContent);
      expect(note.updatedAt).not.toBe(createdAt);
      expect(new Date(note.updatedAt).getTime()).toBeGreaterThan(
        new Date(createdAt).getTime()
      );
    });

    it('should not update note if id does not match', () => {
      useNotesStore.getState().addNote('c1', 'l1', 'Original Content');
      const content = 'Original Content';

      useNotesStore.getState().updateNote('wrong-id', 'New Content');

      const state = useNotesStore.getState();
      expect(state.notes[0]!.content).toBe(content);
    });
  });

  describe('deleteNote', () => {
    it('should delete a note', () => {
      useNotesStore.getState().addNote('c1', 'l1', 'Note to delete');
      const noteId = useNotesStore.getState().notes[0]!.id;

      useNotesStore.getState().deleteNote(noteId);

      const state = useNotesStore.getState();
      expect(state.notes).toHaveLength(0);
    });
  });

  describe('getNotesByLesson', () => {
    it('should return notes for a specific lesson', () => {
      useNotesStore.getState().addNote('c1', 'l1', 'L1 Note');
      useNotesStore.getState().addNote('c1', 'l2', 'L2 Note');

      const lessonNotes = useNotesStore.getState().getNotesByLesson('l1');
      expect(lessonNotes).toHaveLength(1);
      expect(lessonNotes[0]!.content).toBe('L1 Note');
    });
  });

  describe('getNotesByCourse', () => {
    it('should return notes for a specific course', () => {
      useNotesStore.getState().addNote('c1', 'l1', 'C1 Note');
      useNotesStore.getState().addNote('c2', 'l1', 'C2 Note');

      const courseNotes = useNotesStore.getState().getNotesByCourse('c1');
      expect(courseNotes).toHaveLength(1);
      expect(courseNotes[0]!.content).toBe('C1 Note');
    });
  });

  describe('clearNotes', () => {
    it('should remove all notes', () => {
      useNotesStore.getState().addNote('c1', 'l1', 'Note 1');
      useNotesStore.getState().addNote('c2', 'l2', 'Note 2');

      useNotesStore.getState().clearNotes();

      const state = useNotesStore.getState();
      expect(state.notes).toHaveLength(0);
    });
  });
});
