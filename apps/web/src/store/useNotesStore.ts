import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import { generateId } from '../utils/helpers';

export interface Note {
  id: string;
  courseId: string;
  lessonId: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

interface NotesState {
  // State
  notes: Note[];

  // Actions
  addNote: (courseId: string, lessonId: string, content: string) => void;
  updateNote: (noteId: string, content: string) => void;
  deleteNote: (noteId: string) => void;
  getNotesByLesson: (lessonId: string) => Note[];
  getNotesByCourse: (courseId: string) => Note[];
  clearNotes: () => void;
}

/**
 * Store for managing student notes for courses and lessons.
 * Uses persistence middleware to save notes to localStorage.
 */
export const useNotesStore = create<NotesState>()(
  persist(
    (set, get) => ({
      // Initial State
      notes: [],

      // Actions
      addNote: (courseId, lessonId, content) => {
        const newNote: Note = {
          id: generateId(12),
          courseId,
          lessonId,
          content,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };

        set((state) => ({
          notes: [newNote, ...state.notes],
        }));
      },

      updateNote: (noteId, content) => {
        set((state) => ({
          notes: state.notes.map((note) =>
            note.id === noteId
              ? { ...note, content, updatedAt: new Date().toISOString() }
              : note
          ),
        }));
      },

      deleteNote: (noteId) => {
        set((state) => ({
          notes: state.notes.filter((note) => note.id !== noteId),
        }));
      },

      getNotesByLesson: (lessonId) => {
        return get().notes.filter((note) => note.lessonId === lessonId);
      },

      getNotesByCourse: (courseId) => {
        return get().notes.filter((note) => note.courseId === courseId);
      },

      clearNotes: () => {
        set({ notes: [] });
      },
    }),
    {
      name: 'education-website-notes-storage',
    }
  )
);

export default useNotesStore;

