import React from 'react';
import { Flame, Award, Calendar, TrendingUp } from 'lucide-react';
import { useSyllabus } from '../context/SyllabusContext';
import { ContributionHeatmap } from './ContributionHeatmap';

export const StreakView: React.FC<{ onSelectDate: (dateStr: string) => void }> = ({ onSelectDate }) => {
  const { streakStats, logs } = useSyllabus();

  const recentLogs = React.useMemo(() => {
    return [...logs].reverse().slice(0, 15);
  }, [logs]);

  return (
    <div className="space-y-6 my-6">
      {/* Top Streak Header */}
      <div className="bg-[#0e121a] border border-[#1c2433] rounded-2xl p-6 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
              <Flame className="w-8 h-8 fill-amber-500/20" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-slate-100 font-sans">
                  Study Streak & Consistency
                </h2>
                <span className="px-2.5 py-0.5 text-xs font-mono font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20 rounded-full">
                  {streakStats.currentStreak} Days Active
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                Keep completing topics daily to build your engineering momentum
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 font-mono text-center">
            <div className="bg-[#07090e] border border-[#1c2433] rounded-xl p-3">
              <span className="text-[10px] text-slate-400 uppercase">Current</span>
              <div className="text-lg font-bold text-amber-400 mt-0.5">{streakStats.currentStreak}d</div>
            </div>
            <div className="bg-[#07090e] border border-[#1c2433] rounded-xl p-3">
              <span className="text-[10px] text-slate-400 uppercase">Longest</span>
              <div className="text-lg font-bold text-violet-400 mt-0.5">{streakStats.longestStreak}d</div>
            </div>
            <div className="bg-[#07090e] border border-[#1c2433] rounded-xl p-3">
              <span className="text-[10px] text-slate-400 uppercase">Total Days</span>
              <div className="text-lg font-bold text-cyan-400 mt-0.5">{streakStats.totalActiveDays}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Heatmap Grid */}
      <ContributionHeatmap onSelectDate={onSelectDate} />

      {/* Activity Log Feed */}
      <div className="bg-[#0e121a] border border-[#1c2433] rounded-2xl p-5 shadow-xl">
        <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2 mb-4 font-sans border-b border-[#1c2433] pb-3">
          <TrendingUp className="w-4 h-4 text-violet-400" />
          Recent Activity Timeline
        </h3>

        {recentLogs.length === 0 ? (
          <p className="text-xs text-slate-500 text-center py-6">No recent completion activity recorded yet.</p>
        ) : (
          <div className="space-y-2 font-mono text-xs">
            {recentLogs.map((log, i) => (
              <div 
                key={`${log.taskId}-${log.timestamp}-${i}`}
                className="flex items-center justify-between p-2.5 rounded-lg bg-[#07090e] border border-[#1c2433]/60"
              >
                <div className="flex items-center gap-3">
                  <span className={`w-2 h-2 rounded-full ${log.action === 'completed' ? 'bg-emerald-400' : 'bg-rose-400'}`} />
                  <span className="text-slate-300 font-sans font-medium">{log.taskTitle}</span>
                  <span className="text-[10px] text-slate-500">in {log.moduleTitle}</span>
                </div>
                <span className="text-[10px] text-slate-500">{log.dateString}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
