import React, { useState } from 'react';
import { X, Calendar, CheckCircle2, Clock, Plus, Tag } from 'lucide-react';
import { useSyllabus } from '../context/SyllabusContext';

interface HeatmapModalProps {
  dateString: string;
  onClose: () => void;
}

export const HeatmapModal: React.FC<HeatmapModalProps> = ({ dateString, onClose }) => {
  const { logs, modules, logManualActivity } = useSyllabus();
  const [selectedTaskId, setSelectedTaskId] = useState<string>('');

  // Logs for this specific date
  const dayLogs = logs.filter((l) => l.dateString === dateString && l.action === 'completed');

  const formattedDate = new Date(dateString).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  // Flatten all tasks for quick retroactive logging
  const allTasksList = React.useMemo(() => {
    const list: {
      taskId: string;
      taskTitle: string;
      sectionId: string;
      sectionTitle: string;
      moduleId: string;
      moduleTitle: string;
    }[] = [];

    modules.forEach((mod) => {
      mod.sections.forEach((sec) => {
        sec.topics.forEach((top) => {
          top.tasks.forEach((t) => {
            list.push({
              taskId: t.id,
              taskTitle: t.title,
              sectionId: sec.id,
              sectionTitle: sec.title,
              moduleId: mod.id,
              moduleTitle: mod.title,
            });
          });
        });
      });
    });

    return list;
  }, [modules]);

  const handleManualAdd = () => {
    if (!selectedTaskId) return;
    const target = allTasksList.find((t) => t.taskId === selectedTaskId);
    if (!target) return;

    logManualActivity(
      target.taskId,
      target.taskTitle,
      target.sectionId,
      target.sectionTitle,
      target.moduleId,
      target.moduleTitle,
      dateString
    );

    setSelectedTaskId('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
      <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-6 max-w-lg w-full shadow-2xl space-y-5 animate-in fade-in zoom-in duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#21262d] pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <Calendar className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white font-sans">{formattedDate}</h3>
              <p className="text-[11px] font-mono text-slate-400">
                {dayLogs.length} micro-task{dayLogs.length === 1 ? '' : 's'} logged on this date
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg bg-[#0d1117] border border-[#30363d]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* List of Tasks completed on this date */}
        <div className="max-h-60 overflow-y-auto space-y-2.5 pr-1 scrollbar-thin scrollbar-thumb-slate-700">
          {dayLogs.length === 0 ? (
            <div className="text-center py-6 text-slate-500 text-xs font-mono">
              No completed topics recorded on this date.
            </div>
          ) : (
            dayLogs.map((log) => {
              const timeFormatted = new Date(log.timestamp).toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit',
              });

              return (
                <div
                  key={log.id}
                  className="bg-[#0d1117] border border-[#30363d] rounded-xl p-3 flex items-start justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono font-semibold text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">
                        {log.moduleTitle}
                      </span>
                    </div>
                    <p className="text-xs font-medium text-slate-200">{log.taskTitle}</p>
                  </div>

                  <span className="text-[10px] font-mono text-slate-500 shrink-0 flex items-center gap-1">
                    <Clock className="w-3 h-3 text-slate-400" />
                    {timeFormatted}
                  </span>
                </div>
              );
            })
          )}
        </div>

        {/* Retroactive Log Section */}
        <div className="pt-3 border-t border-[#21262d] space-y-2">
          <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
            <Plus className="w-3.5 h-3.5 text-emerald-400" />
            Retroactively log completed topic for this date:
          </label>
          
          <div className="flex gap-2">
            <select
              value={selectedTaskId}
              onChange={(e) => setSelectedTaskId(e.target.value)}
              className="flex-1 bg-[#0d1117] border border-[#30363d] focus:border-emerald-500 text-xs text-slate-200 rounded-xl px-3 py-2 outline-none font-sans"
            >
              <option value="">Select a topic to log...</option>
              {allTasksList.map((t) => (
                <option key={t.taskId} value={t.taskId}>
                  [{t.moduleTitle.split(' ')[0]}] {t.taskTitle}
                </option>
              ))}
            </select>

            <button
              onClick={handleManualAdd}
              disabled={!selectedTaskId}
              className="px-3.5 py-2 text-xs font-bold text-slate-950 bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 rounded-xl transition-colors shadow-md shadow-emerald-500/20"
            >
              Log
            </button>
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-300 hover:text-white bg-slate-800 rounded-xl transition-colors"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
