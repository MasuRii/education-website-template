import { persistentAtom } from '@nanostores/persistent';

export interface Note {
  id: string;
  courseId: string;
  lessonId: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

export const notes = persistentAtom<Note[]>('notes-data', [], {
  encode: JSON.stringify,
  decode: JSON.parse,
});

export const addNote = (courseId: string, lessonId: string, content: string) => {
  const id = Math.random().toString(36).substring(2, 14);
  const newNote: Note = {
    id,
    courseId,
    lessonId,
    content,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  notes.set([newNote, ...notes.get()]);
};

export const updateNote = (noteId: string, content: string) => {
  notes.set(notes.get().map(note => 
    note.id === noteId 
      ? { ...note, content, updatedAt: new Date().toISOString() } 
      : note
  ));
};

export const deleteNote = (noteId: string) => {
  notes.set(notes.get().filter(note => note.id !== noteId));
};

export const clearNotes = () => {
  notes.set([]);
};
