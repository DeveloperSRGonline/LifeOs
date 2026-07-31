import React, { useEffect } from 'react';
import { X, Calendar, Clock } from 'lucide-react';
import { useSyllabus } from '../context/SyllabusContext';

interface HeatmapModalProps {
  dateString: string;
  onClose: () => void;
}

export const HeatmapModal: React.FC<HeatmapModalProps> = ({ dateString, onClose }) => {
  const { logs } = useSyllabus();

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  // Logs for this specific date
  const dayLogs = logs.filter((l) => l.dateString === dateString && l.action === 'completed');

  const formattedDate = new Date(dateString).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
      <div className="bg-[#0e121a] border border-[#1c2433] rounded-2xl p-6 max-w-lg w-full shadow-2xl space-y-5">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#1c2433] pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400">
              <Calendar className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-100 font-sans">{formattedDate}</h3>
              <p className="text-[11px] font-mono text-slate-400">
                {dayLogs.length} micro-task{dayLogs.length === 1 ? '' : 's'} logged on this date
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg bg-[#07090e] border border-[#1c2433]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* List of Tasks completed on this date */}
        <div className="max-h-72 overflow-y-auto space-y-2.5 pr-1 scrollbar-thin scrollbar-thumb-slate-700">
          {dayLogs.length === 0 ? (
            <div className="text-center py-8 text-slate-500 text-xs font-mono">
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
                  className="bg-[#07090e] border border-[#1c2433] rounded-xl p-3 flex items-start justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono font-semibold text-violet-300 bg-violet-500/10 px-1.5 py-0.5 rounded border border-violet-500/20">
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

      </div>
    </div>
  );
};
