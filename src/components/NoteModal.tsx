import React, { useState, useEffect } from 'react';
import { X, FileText, Save, Trash2 } from 'lucide-react';
import { useSyllabus } from '../context/SyllabusContext';

interface NoteModalProps {
  taskId: string;
  taskTitle: string;
  onClose: () => void;
}

export const NoteModal: React.FC<NoteModalProps> = ({ taskId, taskTitle, onClose }) => {
  const { taskNotes, saveTaskNote } = useSyllabus();
  const [noteText, setNoteText] = useState('');

  useEffect(() => {
    setNoteText(taskNotes[taskId] || '');
  }, [taskId, taskNotes]);

  const handleSave = () => {
    saveTaskNote(taskId, noteText);
    onClose();
  };

  const handleDelete = () => {
    saveTaskNote(taskId, '');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
      <div className="bg-[#0e121a] border border-[#1c2433] rounded-2xl p-6 max-w-lg w-full shadow-2xl space-y-4">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#1c2433] pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-100 font-sans">Study Notes & References</h3>
              <p className="text-[11px] font-mono text-slate-400 line-clamp-1">{taskTitle}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg bg-[#07090e] border border-[#1c2433]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Textarea */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-300">
            Notes, Key Takeaways, Code Snippets & Resource Links:
          </label>
          <textarea
            rows={7}
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
            placeholder="Write key takeaways, LeetCode / GitHub links, command cheat sheets, or interview review notes here..."
            className="w-full bg-[#07090e] border border-[#1c2433] focus:border-violet-500 text-xs font-mono text-slate-200 p-3 rounded-xl outline-none leading-relaxed placeholder-slate-600 resize-none"
          />
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between pt-2 border-t border-[#1c2433]">
          {taskNotes[taskId] ? (
            <button
              onClick={handleDelete}
              className="px-3 py-2 text-xs font-semibold text-rose-400 hover:text-rose-300 hover:bg-rose-950/30 rounded-xl transition-colors flex items-center gap-1.5 font-mono"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Delete Note
            </button>
          ) : (
            <span />
          )}

          <div className="flex items-center gap-2 font-mono">
            <button
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-slate-300 hover:text-white bg-[#151b26] rounded-xl transition-colors border border-[#1c2433]"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-4 py-2 text-xs font-bold text-white bg-violet-600 hover:bg-violet-500 rounded-xl transition-colors shadow-md shadow-violet-600/30 flex items-center gap-1.5"
            >
              <Save className="w-3.5 h-3.5" />
              Save Note
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
