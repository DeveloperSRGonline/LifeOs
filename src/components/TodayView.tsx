import React, { useState } from 'react';
import { Calendar, CheckCircle2, Circle, Clock, Flame, Plus, Sparkles, AlertCircle, ArrowRight } from 'lucide-react';
import { useTasks } from '../context/TasksContext';
import { useHabits } from '../context/HabitsContext';
import { useClock } from '../context/ClockContext';
import { NavFeature } from '../components/Sidebar';
import { LifeTask } from '../types';

interface TodayViewProps {
  onNavigate: (feature: NavFeature) => void;
  onOpenTaskDetail: (task: LifeTask) => void;
}

export const TodayView: React.FC<TodayViewProps> = ({ onNavigate, onOpenTaskDetail }) => {
  const { tasks, completeTask, addTask } = useTasks();
  const { habits, logHabit, getHabitLog } = useHabits();
  const { sessions } = useClock();

  const [quickTitle, setQuickTitle] = useState('');

  const todayStr = new Date().toISOString().split('T')[0];

  // Overdue tasks
  const overdueTasks = tasks.filter(
    t => t.status !== 'done' && t.dueDate && t.dueDate < todayStr
  );

  // Today's tasks
  const todayTasks = tasks.filter(
    t => t.dueDate === todayStr || (!t.dueDate && t.status !== 'done')
  );

  // Today's focus time calculation
  const todaySessions = sessions.filter(s => s.endedAt.startsWith(todayStr));
  const totalTodayFocusSeconds = todaySessions.reduce((acc, s) => acc + s.durationSeconds, 0);
  const totalTodayFocusMinutes = Math.round(totalTodayFocusSeconds / 60);

  const handleQuickAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickTitle.trim()) return;
    addTask({
      title: quickTitle.trim(),
      dueDate: todayStr,
      status: 'todo',
      priority: 'P3',
    });
    setQuickTitle('');
  };

  return (
    <div className="space-y-6">
      {/* Top Banner / Welcome */}
      <div className="bg-gradient-to-r from-violet-900/40 via-indigo-900/30 to-[#0e121a] border border-violet-500/20 rounded-2xl p-6 relative overflow-hidden shadow-xl">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-violet-600/10 to-transparent pointer-events-none" />
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-2 text-violet-400 font-mono text-xs font-semibold mb-1">
              <Calendar className="w-3.5 h-3.5" />
              <span>{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' })}</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-100 font-sans tracking-tight">
              Good day, Commander
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              You have <span className="text-violet-300 font-bold">{todayTasks.filter(t => t.status !== 'done').length} tasks</span> due today and <span className="text-amber-400 font-bold">{habits.length} habits</span> scheduled.
            </p>
          </div>

          <div className="flex items-center gap-3 bg-[#07090e]/60 border border-[#1c2433] p-3 rounded-xl">
            <div className="p-2 rounded-lg bg-violet-600/20 text-violet-400">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[10px] font-mono text-slate-400">Today's Focus</div>
              <div className="text-sm font-bold font-mono text-slate-100">{totalTodayFocusMinutes} mins</div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Add Bar */}
      <form onSubmit={handleQuickAdd} className="flex gap-2">
        <div className="flex-1 relative">
          <input
            type="text"
            value={quickTitle}
            onChange={(e) => setQuickTitle(e.target.value)}
            placeholder="Add task to Today... (e.g. Finish API integration p1 #work)"
            className="w-full bg-[#0e121a] border border-[#1c2433] focus:border-violet-500/50 rounded-xl px-4 py-3 text-xs text-slate-100 placeholder-slate-500 focus:outline-none transition-all shadow-inner font-sans"
          />
        </div>
        <button
          type="submit"
          className="px-4 py-3 bg-violet-600 hover:bg-violet-500 text-white rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all shadow-lg shadow-violet-600/20 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add Task</span>
        </button>
      </form>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Main Left: Tasks Column (2 cols wide) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Overdue Section */}
          {overdueTasks.length > 0 && (
            <div className="bg-[#0e121a] border border-rose-500/30 rounded-2xl p-4 shadow-xl">
              <div className="flex items-center gap-2 mb-3 text-rose-400 font-semibold text-xs">
                <AlertCircle className="w-4 h-4" />
                <span>Overdue Tasks ({overdueTasks.length})</span>
              </div>
              <div className="space-y-2">
                {overdueTasks.map(task => (
                  <div
                    key={task.id}
                    className="flex items-center justify-between p-3 rounded-xl bg-[#151b26]/50 border border-[#1c2433] hover:border-rose-500/40 transition-all group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <button onClick={() => completeTask(task.id)} className="text-slate-500 hover:text-emerald-400">
                        <Circle className="w-4 h-4" />
                      </button>
                      <span
                        onClick={() => onOpenTaskDetail(task)}
                        className="text-xs text-slate-200 hover:text-violet-300 font-medium truncate cursor-pointer"
                      >
                        {task.title}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/20">
                      {task.dueDate}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Today's Tasks */}
          <div className="bg-[#0e121a] border border-[#1c2433] rounded-2xl p-5 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-violet-400" />
                Today's Action Items
              </h2>
              <button
                onClick={() => onNavigate('tasks')}
                className="text-xs text-violet-400 hover:text-violet-300 flex items-center gap-1 font-mono"
              >
                <span>View All Boards</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>

            {todayTasks.length === 0 ? (
              <div className="text-center py-8 text-slate-500 text-xs font-mono">
                No tasks scheduled for today. Use the input above to capture one!
              </div>
            ) : (
              <div className="space-y-2">
                {todayTasks.map(task => {
                  const isDone = task.status === 'done';
                  return (
                    <div
                      key={task.id}
                      className={`flex items-center justify-between p-3 rounded-xl border transition-all ${
                        isDone
                          ? 'bg-[#151b26]/30 border-[#1c2433] opacity-60'
                          : 'bg-[#151b26] border-[#1c2433] hover:border-violet-500/40'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <button onClick={() => completeTask(task.id)} className="transition-colors">
                          {isDone ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                          ) : (
                            <Circle className="w-4 h-4 text-slate-500 hover:text-violet-400" />
                          )}
                        </button>
                        <span
                          onClick={() => onOpenTaskDetail(task)}
                          className={`text-xs font-medium cursor-pointer truncate ${
                            isDone ? 'line-through text-slate-500' : 'text-slate-200 hover:text-violet-300'
                          }`}
                        >
                          {task.title}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${
                          task.priority === 'P1' ? 'bg-rose-500/10 text-rose-400 border-rose-500/20' :
                          task.priority === 'P2' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                          'bg-slate-500/10 text-slate-400 border-slate-500/20'
                        }`}>
                          {task.priority}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

        </div>

        {/* Right Sidebar: Habits Widget */}
        <div className="space-y-6">
          <div className="bg-[#0e121a] border border-[#1c2433] rounded-2xl p-5 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                <Flame className="w-4 h-4 text-amber-400" />
                Today's Habits
              </h2>
              <button
                onClick={() => onNavigate('habits')}
                className="text-xs text-amber-400 hover:text-amber-300 flex items-center gap-1 font-mono"
              >
                <span>Tracker</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>

            <div className="space-y-3">
              {habits.map(habit => {
                const log = getHabitLog(habit.id, todayStr);
                const isDone = log?.status === 'done';

                return (
                  <div
                    key={habit.id}
                    className="flex items-center justify-between p-3 rounded-xl bg-[#151b26] border border-[#1c2433] hover:border-amber-500/30 transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-lg">{habit.emoji}</span>
                      <div>
                        <div className={`text-xs font-semibold ${isDone ? 'line-through text-slate-500' : 'text-slate-200'}`}>
                          {habit.name}
                        </div>
                        <div className="text-[10px] font-mono text-amber-400/80">
                          🔥 {habit.currentStreak} day streak
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => logHabit(habit.id, todayStr, isDone ? 'missed' : 'done')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all ${
                        isDone
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                          : 'bg-[#07090e] border border-[#1c2433] text-slate-400 hover:text-amber-400 hover:border-amber-500/40'
                      }`}
                    >
                      {isDone ? '✓ Done' : 'Check'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
