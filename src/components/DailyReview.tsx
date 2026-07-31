import React, { useState } from 'react';
import { ClipboardList, CheckCircle2, Flame, Clock, Sparkles, BookOpen } from 'lucide-react';
import { useTasks } from '../context/TasksContext';
import { useHabits } from '../context/HabitsContext';
import { useClock } from '../context/ClockContext';

export const DailyReview: React.FC = () => {
  const { tasks } = useTasks();
  const { habits, habitLogs } = useHabits();
  const { sessions } = useClock();

  const [journalNote, setJournalNote] = useState('');
  const [savedJournal, setSavedJournal] = useState<string | null>(null);

  const todayStr = new Date().toISOString().split('T')[0];

  const todayCompletedTasks = tasks.filter(t => t.completedAt && t.completedAt.startsWith(todayStr));
  const todayHabitLogs = habitLogs.filter(l => l.date === todayStr && l.status === 'done');
  const todaySessions = sessions.filter(s => s.endedAt.startsWith(todayStr));

  const totalFocusSeconds = todaySessions.reduce((acc, s) => acc + s.durationSeconds, 0);
  const totalFocusMins = Math.round(totalFocusSeconds / 60);

  const handleSaveJournal = (e: React.FormEvent) => {
    e.preventDefault();
    if (journalNote.trim()) {
      setSavedJournal(journalNote.trim());
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-[#0e121a] border border-[#1c2433] p-6 rounded-2xl shadow-xl space-y-2">
        <h1 className="text-xl font-bold text-slate-100 font-sans flex items-center gap-2">
          <ClipboardList className="w-5 h-5 text-violet-400" />
          Daily & Weekly Review
        </h1>
        <p className="text-xs text-slate-400">
          Auto-generated summary of your daily achievements, habit streaks, and focus metrics.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-[#0e121a] border border-[#1c2433] p-4 rounded-2xl shadow-lg flex items-center gap-3">
          <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-xl">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] font-mono text-slate-500">Tasks Completed</div>
            <div className="text-lg font-bold font-mono text-slate-100">{todayCompletedTasks.length} tasks</div>
          </div>
        </div>

        <div className="bg-[#0e121a] border border-[#1c2433] p-4 rounded-2xl shadow-lg flex items-center gap-3">
          <div className="p-3 bg-amber-500/10 text-amber-400 rounded-xl">
            <Flame className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] font-mono text-slate-500">Habits Logged</div>
            <div className="text-lg font-bold font-mono text-slate-100">{todayHabitLogs.length} / {habits.length}</div>
          </div>
        </div>

        <div className="bg-[#0e121a] border border-[#1c2433] p-4 rounded-2xl shadow-lg flex items-center gap-3">
          <div className="p-3 bg-violet-500/10 text-violet-400 rounded-xl">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] font-mono text-slate-500">Total Focus Time</div>
            <div className="text-lg font-bold font-mono text-slate-100">{totalFocusMins} mins</div>
          </div>
        </div>
      </div>

      {/* Daily Reflection Journal Entry */}
      <div className="bg-[#0e121a] border border-[#1c2433] rounded-2xl p-6 shadow-xl space-y-4">
        <h3 className="text-sm font-bold text-slate-100 font-sans flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-violet-400" />
          Daily Reflection & Journal
        </h3>

        {savedJournal ? (
          <div className="p-4 bg-[#151b26] border border-[#1c2433] rounded-xl space-y-2">
            <div className="text-[10px] font-mono text-violet-400">Journal Saved for {todayStr}:</div>
            <p className="text-xs text-slate-200 font-mono leading-relaxed">{savedJournal}</p>
            <button
              onClick={() => setSavedJournal(null)}
              className="text-[10px] font-mono text-slate-400 hover:text-violet-300 underline"
            >
              Edit Reflection
            </button>
          </div>
        ) : (
          <form onSubmit={handleSaveJournal} className="space-y-3">
            <textarea
              rows={4}
              value={journalNote}
              onChange={(e) => setJournalNote(e.target.value)}
              placeholder="What went well today? What will you improve tomorrow?"
              className="w-full bg-[#151b26] border border-[#1c2433] rounded-xl p-3 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-violet-500/40 font-mono resize-none"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-violet-600 hover:bg-violet-500 text-white rounded-xl font-mono text-xs font-bold shadow-lg shadow-violet-600/30 transition-all"
            >
              Save Reflection
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
