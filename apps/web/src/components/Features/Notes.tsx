import { Edit2, Plus, Trash2 } from 'lucide-react';
import React, { useState } from 'react';

import { useNotesStore } from '../../store/useNotesStore';
import { formatDate } from '../../utils/formatters';
import { Button, Card } from '../UI';

interface NotesProps {
  courseId: string;
  lessonId: string;
}

const Notes: React.FC<NotesProps> = ({ courseId, lessonId }) => {
  const { notes, addNote, updateNote, deleteNote } = useNotesStore();
  const [newNoteContent, setNewNoteContent] = useState('');
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [editContent, setEditContent] = useState('');
  const [isAdding, setIsAdding] = useState(false);

  const lessonNotes = notes.filter((note) => note.lessonId === lessonId);

  const handleAddNote = () => {
    if (newNoteContent.trim()) {
      addNote(courseId, lessonId, newNoteContent.trim());
      setNewNoteContent('');
      setIsAdding(false);
    }
  };

  const handleUpdateNote = (noteId: string) => {
    if (editContent.trim()) {
      updateNote(noteId, editContent.trim());
      setEditingNoteId(null);
      setEditContent('');
    }
  };

  const startEditing = (noteId: string, content: string) => {
    setEditingNoteId(noteId);
    setEditContent(content);
  };

  return (
    <div className="space-y-6 mt-8">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold">Your Notes</h3>
        {!isAdding && (
          <Button
            onClick={() => setIsAdding(true)}
            variant="outline"
            size="sm"
            className="flex items-center gap-2"
          >
            <Plus size={16} />
            Add Note
          </Button>
        )}
      </div>

      {isAdding && (
        <Card className="p-4 border-primary/20 bg-primary/5">
          <div className="space-y-4">
            <textarea
              value={newNoteContent}
              onChange={(e) => setNewNoteContent(e.target.value)}
              placeholder="Type your note here..."
              className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent min-h-[100px] bg-white"
              autoFocus
            />
            <div className="flex justify-end gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsAdding(false)}
              >
                Cancel
              </Button>
              <Button
                size="sm"
                onClick={handleAddNote}
                disabled={!newNoteContent.trim()}
              >
                Save Note
              </Button>
            </div>
          </div>
        </Card>
      )}

      <div className="space-y-4">
        {lessonNotes.length === 0 ? (
          <div className="text-center py-10 bg-gray-50 rounded-xl border-2 border-dashed border-gray-200">
            <p className="text-gray-500">No notes for this lesson yet.</p>
          </div>
        ) : (
          lessonNotes.map((note) => (
            <Card key={note.id} className="p-4">
              {editingNoteId === note.id ? (
                <div className="space-y-4">
                  <textarea
                    value={editContent}
                    onChange={(e) => setEditContent(e.target.value)}
                    className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent min-h-[100px]"
                    autoFocus
                  />
                  <div className="flex justify-end gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setEditingNoteId(null)}
                    >
                      Cancel
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => handleUpdateNote(note.id)}
                      disabled={!editContent.trim()}
                    >
                      Update
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="group relative">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs text-gray-500 font-medium">
                      {formatDate(note.updatedAt)}
                    </span>
                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => startEditing(note.id, note.content)}
                        className="p-1 text-gray-400 hover:text-primary transition-colors"
                        title="Edit note"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button
                        onClick={() => deleteNote(note.id)}
                        className="p-1 text-gray-400 hover:text-red-500 transition-colors"
                        title="Delete note"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                  <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">
                    {note.content}
                  </p>
                </div>
              )}
            </Card>
          ))
        )}
      </div>
    </div>
  );
};

export default Notes;
