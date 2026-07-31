import React from 'react';
import { Star, Check, Trash2, BookOpen } from 'lucide-react';
import { useSyllabus } from '../context/SyllabusContext';

export const BookmarksView: React.FC<{ onOpenNoteModal: (taskId: string, title: string) => void }> = ({
  onOpenNoteModal
}) => {
  const { 
    modules, 
    bookmarkedTaskIds, 
    completedTaskIds, 
    toggleBookmark, 
    toggleTaskCompletion,
    taskNotes
  } = useSyllabus();

  // Find all bookmarked tasks with module/section metadata
  const bookmarkedTasks = React.useMemo(() => {
    const list: {
      taskId: string;
      taskTitle: string;
      tags?: string[];
      moduleNumber: number;
      moduleTitle: string;
      sectionTitle: string;
    }[] = [];

    modules.forEach((mod) => {
      mod.sections.forEach((sec) => {
        sec.topics.forEach((top) => {
          top.tasks.forEach((t) => {
            if (bookmarkedTaskIds.has(t.id)) {
              list.push({
                taskId: t.id,
                taskTitle: t.title,
                tags: t.tags,
                moduleNumber: mod.moduleNumber,
                moduleTitle: mod.title,
                sectionTitle: sec.title,
              });
            }
          });
        });
      });
    });

    return list;
  }, [modules, bookmarkedTaskIds]);

  if (bookmarkedTasks.length === 0) {
    return (
      <div className="bg-[#0e121a] border border-[#1c2433] rounded-2xl p-12 text-center my-6">
        <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mx-auto mb-4 text-amber-400">
          <Star className="w-6 h-6" />
        </div>
        <h3 className="text-base font-bold text-slate-100 mb-1 font-sans">No Bookmarked Topics Yet</h3>
        <p className="text-xs text-slate-400 max-w-md mx-auto leading-relaxed">
          Bookmark important topics from the syllabus view by clicking the star icon next to any task to quickly reference them here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4 my-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2 font-sans">
            <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
            Bookmarked Topics ({bookmarkedTasks.length})
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">Quick access to your starred topics across all engineering modules</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {bookmarkedTasks.map((item) => {
          const isCompleted = completedTaskIds.has(item.taskId);
          const noteContent = taskNotes[item.taskId];

          return (
            <div
              key={item.taskId}
              className={`bg-[#0e121a] border rounded-xl p-4 transition-all flex flex-col justify-between ${
                isCompleted 
                  ? 'border-emerald-500/20 bg-emerald-950/10' 
                  : 'border-[#1c2433] hover:border-violet-500/30'
              }`}
            >
              <div>
                <div className="flex items-center justify-between text-[11px] font-mono mb-2">
                  <span className="text-violet-400 font-bold bg-violet-500/10 px-2 py-0.5 rounded border border-violet-500/20">
                    Mod {item.moduleNumber}: {item.moduleTitle}
                  </span>
                  <button
                    onClick={() => toggleBookmark(item.taskId)}
                    className="text-slate-400 hover:text-amber-400 transition-colors p-1"
                    title="Remove Bookmark"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex items-start gap-3 mt-1">
                  <button
                    onClick={() => toggleTaskCompletion(item.taskId, item.taskTitle, '', item.sectionTitle, '', item.moduleTitle)}
                    className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-all ${
                      isCompleted 
                        ? 'bg-emerald-500 border-emerald-400 text-slate-950' 
                        : 'bg-[#07090e] border-slate-600 hover:border-violet-400 text-transparent'
                    }`}
                  >
                    <Check className="w-3 h-3 stroke-[3]" />
                  </button>

                  <div>
                    <h4 className={`text-sm font-medium ${isCompleted ? 'line-through text-slate-400' : 'text-slate-200'}`}>
                      {item.taskTitle}
                    </h4>

                    {item.tags && (
                      <div className="flex items-center gap-1.5 flex-wrap mt-2">
                        {item.tags.map(t => (
                          <span key={t} className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#151b26] text-slate-400 border border-[#1c2433]">
                            #{t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {noteContent && (
                <div 
                  onClick={() => onOpenNoteModal(item.taskId, item.taskTitle)}
                  className="mt-3 text-[11px] text-violet-300 bg-violet-950/30 border border-violet-500/20 rounded-lg p-2 font-mono truncate cursor-pointer hover:border-violet-400/40"
                >
                  📝 {noteContent}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
