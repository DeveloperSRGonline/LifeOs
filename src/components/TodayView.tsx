import React, { useState } from 'react';
import { Calendar, CheckCircle2, Circle, Clock, Flame, Plus, AlertCircle, ArrowRight, Play, Tag, Hourglass, Pin } from 'lucide-react';
import { useTasks } from '../context/TasksContext';
import { useHabits } from '../context/HabitsContext';
import { useClock } from '../context/ClockContext';
import { useCountdown } from '../context/CountdownContext';
import { NavFeature } from '../components/Sidebar';
import { LifeTask, TaskPriority } from '../types';
import { TaskQuickInput } from './TaskQuickInput';
import { TaskCompletionModal } from './TaskCompletionModal';
import { calculateTimeRemaining } from './CountdownsView';

interface TodayViewProps {
  onNavigate: (feature: NavFeature) => void;
  onOpenTaskDetail: (task: LifeTask) => void;
}

export const TodayView: React.FC<TodayViewProps> = ({ onNavigate, onOpenTaskDetail }) => {
  const { tasks, completeTask, addTask } = useTasks();
  const { habits, logHabit, getHabitLog } = useHabits();
  const { sessions, setTimerTarget } = useClock();
  const { countdowns } = useCountdown();

  const [quickTitle, setQuickTitle] = useState('');
  const [taskToComplete, setTaskToComplete] = useState<LifeTask | null>(null);

  const todayStr = new Date().toISOString().split('T')[0];

  // Overdue tasks: Due strictly before today and not completed
  const overdueTasks = tasks.filter(
    t => t.status !== 'done' && t.dueDate && t.dueDate < todayStr
  );

  // Today's tasks: Strictly due today (not including unscheduled backlog items)
  const todayTasks = tasks.filter(
    t => t.dueDate === todayStr
  );

  const completedTodayTasks = todayTasks.filter(t => t.status === 'done');
  const taskProgressPercent = todayTasks.length > 0 
    ? Math.round((completedTodayTasks.length / todayTasks.length) * 100) 
    : 0;

  // Habit completion rate
  const todayHabitsDoneCount = habits.filter(h => getHabitLog(h.id, todayStr)?.status === 'done').length;
  const habitProgressPercent = habits.length > 0
    ? Math.round((todayHabitsDoneCount / habits.length) * 100)
    : 0;

  // Today's focus time calculation
  const todaySessions = sessions.filter(s => s.endedAt && s.endedAt.startsWith(todayStr));
  const totalTodayFocusSeconds = todaySessions.reduce((acc, s) => acc + s.durationSeconds, 0);
  const totalTodayFocusMinutes = Math.round(totalTodayFocusSeconds / 60);

  // Smart quick add parser
  const handleQuickAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickTitle.trim()) return;

    let input = quickTitle.trim();
    let priority: TaskPriority = 'P3';
    const tags: string[] = [];

    // Parse Priority (e.g. p1, p2, p3, p4 or P1, P2, etc.)
    const priorityMatch = input.match(/\b(p[1-4]|P[1-4])\b/);
    if (priorityMatch) {
      priority = priorityMatch[1].toUpperCase() as TaskPriority;
      input = input.replace(priorityMatch[0], '').trim();
    }

    // Parse Hashtags (e.g. #work #dev)
    const tagMatches = input.match(/#[\w-]+/g);
    if (tagMatches) {
      tagMatches.forEach(tag => {
        tags.push(tag.replace('#', ''));
        input = input.replace(tag, '').trim();
      });
    }

    addTask({
      title: input || quickTitle.trim(),
      dueDate: todayStr,
      status: 'todo',
      priority,
      tags: tags.length > 0 ? tags : undefined,
    });

    setQuickTitle('');
  };

  const handleStartFocusOnTask = (task: LifeTask) => {
    setTimerTarget(task.id, task.title);
    onNavigate('clock');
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
              You have <span className="text-violet-300 font-bold">{todayTasks.filter(t => t.status !== 'done').length} tasks</span> due today and <span className="text-amber-400 font-bold">{habits.length - todayHabitsDoneCount} habits</span> remaining.
            </p>
          </div>

          <div className="flex items-center gap-4">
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

        {/* Dynamic Day Progress Line */}
        <div className="mt-5 pt-4 border-t border-violet-500/10 flex flex-col sm:flex-row items-center gap-4">
          <div className="flex-1 w-full space-y-1.5">
            <div className="flex justify-between text-[11px] font-mono text-slate-400">
              <span>Today's Task Completion</span>
              <span className="text-violet-300 font-bold">{completedTodayTasks.length}/{todayTasks.length} ({taskProgressPercent}%)</span>
            </div>
            <div className="w-full bg-[#07090e] rounded-full h-2 overflow-hidden border border-[#1c2433]">
              <div
                className="bg-gradient-to-r from-violet-600 to-indigo-400 h-full rounded-full transition-all duration-500"
                style={{ width: `${taskProgressPercent}%` }}
              />
            </div>
          </div>

          <div className="flex-1 w-full space-y-1.5">
            <div className="flex justify-between text-[11px] font-mono text-slate-400">
              <span>Habit Completion</span>
              <span className="text-amber-400 font-bold">{todayHabitsDoneCount}/{habits.length} ({habitProgressPercent}%)</span>
            </div>
            <div className="w-full bg-[#07090e] rounded-full h-2 overflow-hidden border border-[#1c2433]">
              <div
                className="bg-gradient-to-r from-amber-500 to-orange-400 h-full rounded-full transition-all duration-500"
                style={{ width: `${habitProgressPercent}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Quick Add Bar with Custom Mini Calendar Overlay, Priority, & Tag Pickers */}
      <TaskQuickInput
        defaultDueDate={todayStr}
        placeholder="Add task to Today... (e.g. Finish API integration p1 #work)"
        onAddTask={(newTask) => {
          addTask({
            title: newTask.title,
            dueDate: newTask.dueDate || todayStr,
            priority: newTask.priority,
            tags: newTask.tags,
            status: 'todo',
          });
        }}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Main Left: Tasks Column (2 cols wide) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Overdue Section */}
          {overdueTasks.length > 0 && (
            <div className="bg-[#0e121a] border border-rose-500/30 rounded-2xl p-4 shadow-xl">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2 text-rose-400 font-semibold text-xs font-mono">
                  <AlertCircle className="w-4 h-4" />
                  <span>Overdue Tasks ({overdueTasks.length})</span>
                </div>
                <span className="text-[10px] text-slate-400">Needs Immediate Action</span>
              </div>
              <div className="space-y-2">
                {overdueTasks.map(task => (
                  <div
                    key={task.id}
                    className="flex items-center justify-between p-3 rounded-xl bg-[#151b26]/50 border border-[#1c2433] hover:border-rose-500/40 transition-all group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <button onClick={() => setTaskToComplete(task)} className="text-slate-500 hover:text-emerald-400 shrink-0">
                        <Circle className="w-4 h-4" />
                      </button>
                      <span
                        onClick={() => onOpenTaskDetail(task)}
                        className="text-xs text-slate-200 hover:text-violet-300 font-medium truncate cursor-pointer"
                      >
                        {task.title}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => handleStartFocusOnTask(task)}
                        title="Start Focus Timer on this task"
                        className="p-1.5 rounded-lg bg-violet-600/20 text-violet-400 hover:bg-violet-600 hover:text-white transition-all text-xs flex items-center gap-1"
                      >
                        <Play className="w-3 h-3 fill-current" />
                      </button>
                      <span className="text-[10px] font-mono text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/20">
                        {task.dueDate}
                      </span>
                    </div>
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
              <div className="text-center py-10 bg-[#151b26]/20 rounded-xl border border-dashed border-[#1c2433] text-slate-500 text-xs font-mono space-y-2">
                <p>No tasks scheduled specifically for today.</p>
                <p className="text-[11px] text-slate-600">Type above to quick-add, or schedule backlog items in All Tasks view.</p>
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
                      <div className="flex items-center gap-3 min-w-0 flex-1">
                        <button
                          onClick={() => {
                            if (isDone) {
                              completeTask(task.id);
                            } else {
                              setTaskToComplete(task);
                            }
                          }}
                          className="transition-colors shrink-0"
                        >
                          {isDone ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                          ) : (
                            <Circle className="w-4 h-4 text-slate-500 hover:text-violet-400" />
                          )}
                        </button>
                        <div className="min-w-0 flex-1">
                          <span
                            onClick={() => onOpenTaskDetail(task)}
                            className={`text-xs font-medium cursor-pointer block truncate ${
                              isDone ? 'line-through text-slate-500' : 'text-slate-200 hover:text-violet-300'
                            }`}
                          >
                            {task.title}
                          </span>
                          {task.tags && task.tags.length > 0 && (
                            <div className="flex items-center gap-1 mt-1">
                              {task.tags.map(t => (
                                <span key={t} className="inline-flex items-center gap-0.5 text-[9px] font-mono text-violet-400 bg-violet-500/10 px-1.5 py-0.2 rounded border border-violet-500/20">
                                  <Tag className="w-2.5 h-2.5" />
                                  {t}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {!isDone && (
                          <button
                            onClick={() => handleStartFocusOnTask(task)}
                            title="Start Focus session on this task"
                            className="p-1.5 rounded-lg bg-violet-600/10 text-violet-400 hover:bg-violet-600 hover:text-white transition-all text-xs flex items-center gap-1 font-mono"
                          >
                            <Play className="w-3 h-3 fill-current" />
                            <span className="text-[10px]">Focus</span>
                          </button>
                        )}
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

        {/* Right Sidebar: Habits & Countdowns Widget */}
        <div className="space-y-6">
          
          {/* Pinned Countdowns Widget */}
          <div className="bg-[#0e121a] border border-[#1c2433] rounded-2xl p-5 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                <Hourglass className="w-4 h-4 text-violet-400" />
                Key Countdowns
              </h2>
              <button
                onClick={() => onNavigate('countdowns')}
                className="text-xs text-violet-400 hover:text-violet-300 flex items-center gap-1 font-mono"
              >
                <span>View All</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>

            {countdowns.filter(c => c.isPinned || !calculateTimeRemaining(c.targetDate).isPast).slice(0, 3).length === 0 ? (
              <div className="text-center py-4 text-slate-500 text-xs font-mono">
                No active countdowns.
              </div>
            ) : (
              <div className="space-y-2.5">
                {countdowns
                  .filter(c => c.isPinned || !calculateTimeRemaining(c.targetDate).isPast)
                  .sort((a, b) => (b.isPinned ? 1 : 0) - (a.isPinned ? 1 : 0) || new Date(a.targetDate).getTime() - new Date(b.targetDate).getTime())
                  .slice(0, 3)
                  .map(cd => {
                    const time = calculateTimeRemaining(cd.targetDate, cd.startDate);
                    return (
                      <div
                        key={cd.id}
                        onClick={() => onNavigate('countdowns')}
                        className="p-3 rounded-xl bg-[#151b26] border border-[#1c2433] hover:border-violet-500/30 transition-all cursor-pointer space-y-2 group"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="text-base">{cd.emoji || '⏰'}</span>
                            <span className="text-xs font-bold text-slate-200 truncate group-hover:text-violet-300">
                              {cd.title}
                            </span>
                          </div>
                          {cd.isPinned && (
                            <Pin className="w-3 h-3 text-amber-400 fill-current shrink-0" />
                          )}
                        </div>

                        <div className="flex items-center justify-between text-[11px] font-mono">
                          <span className="text-slate-400">
                            {new Date(cd.targetDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                          </span>
                          {!time.isPast ? (
                            <span className="text-violet-400 font-bold">
                              {time.days}d {time.hours}h {time.minutes}m left
                            </span>
                          ) : (
                            <span className="text-amber-400 font-semibold">Passed</span>
                          )}
                        </div>
                      </div>
                    );
                  })}
              </div>
            )}
          </div>

          {/* Today's Habits */}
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
      {/* Task Completion Mindset Modal */}
      <TaskCompletionModal
        task={taskToComplete}
        onClose={() => setTaskToComplete(null)}
        onConfirmComplete={(taskId, mindset, mindsetText) => {
          completeTask(taskId, mindset, mindsetText);
        }}
      />
    </div>
  );
};

