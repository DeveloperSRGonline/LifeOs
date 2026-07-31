import React, { useMemo, useState } from 'react';
import { FileText, Search, Edit3, Trash2 } from 'lucide-react';
import { useSyllabus } from '../context/SyllabusContext';

export const NotesView: React.FC<{ onOpenNoteModal: (taskId: string, title: string) => void }> = ({
  onOpenNoteModal
}) => {
  const { modules, taskNotes, saveTaskNote } = useSyllabus();
  const [query, setQuery] = useState('');

  const notesList = useMemo(() => {
    const list: {
      taskId: string;
      taskTitle: string;
      note: string;
      moduleNumber: number;
      moduleTitle: string;
    }[] = [];

    modules.forEach((mod) => {
      mod.sections.forEach((sec) => {
        sec.topics.forEach((top) => {
          top.tasks.forEach((t) => {
            const n = taskNotes[t.id];
            if (n && n.trim()) {
              list.push({
                taskId: t.id,
                taskTitle: t.title,
                note: n,
                moduleNumber: mod.moduleNumber,
                moduleTitle: mod.title,
              });
            }
          });
        });
      });
    });

    return list;
  }, [modules, taskNotes]);

  const filteredNotes = useMemo(() => {
    if (!query.trim()) return notesList;
    const q = query.toLowerCase();
    return notesList.filter(item => 
      item.taskTitle.toLowerCase().includes(q) || 
      item.note.toLowerCase().includes(q) ||
      item.moduleTitle.toLowerCase().includes(q)
    );
  }, [notesList, query]);

  if (notesList.length === 0) {
    return (
      <div className="bg-[#0e121a] border border-[#1c2433] rounded-2xl p-12 text-center my-6">
        <div className="w-12 h-12 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center mx-auto mb-4 text-violet-400">
          <FileText className="w-6 h-6" />
        </div>
        <h3 className="text-base font-bold text-slate-100 mb-1 font-sans">No Study Notes Written Yet</h3>
        <p className="text-xs text-slate-400 max-w-md mx-auto leading-relaxed">
          Add notes to any topic in the syllabus to document code snippets, key learnings, and review notes.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4 my-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2 font-sans">
            <FileText className="w-5 h-5 text-violet-400" />
            Study Notes Repository ({notesList.length})
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">Centralized notes across all engineering topics</p>
        </div>

        <div className="relative min-w-[240px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search notes..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-[#0e121a] border border-[#1c2433] focus:border-violet-500 rounded-xl pl-9 pr-4 py-1.5 text-xs text-slate-200 placeholder-slate-500 outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredNotes.map((item) => (
          <div
            key={item.taskId}
            className="bg-[#0e121a] border border-[#1c2433] hover:border-violet-500/30 rounded-xl p-4 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between text-[11px] font-mono mb-2">
                <span className="text-violet-400 font-bold bg-violet-500/10 px-2 py-0.5 rounded border border-violet-500/20">
                  Mod {item.moduleNumber}: {item.moduleTitle}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => onOpenNoteModal(item.taskId, item.taskTitle)}
                    className="text-slate-400 hover:text-violet-400 p-1 transition-colors"
                    title="Edit Note"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => saveTaskNote(item.taskId, '')}
                    className="text-slate-400 hover:text-rose-400 p-1 transition-colors"
                    title="Delete Note"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <h4 className="text-sm font-semibold text-slate-200 mb-2">{item.taskTitle}</h4>

              <div className="bg-[#07090e] border border-[#1c2433] rounded-lg p-3 text-xs text-slate-300 font-mono whitespace-pre-wrap leading-relaxed max-h-40 overflow-y-auto">
                {item.note}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
