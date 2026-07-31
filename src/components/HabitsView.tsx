import React, { useState } from 'react';
import { Flame, Plus, Check, Calendar, Sun, Moon, Clock, Award } from 'lucide-react';
import { useHabits } from '../context/HabitsContext';
import { LifeHabit, HabitTimeOfDay } from '../types';

export const HabitsView: React.FC = () => {
  const { habits, logHabit, getHabitLog, addHabit } = useHabits();
  const [showAddModal, setShowAddModal] = useState(false);
  const [name, setName] = useState('');
  const [emoji, setEmoji] = useState('🔥');
  const [timeOfDay, setTimeOfDay] = useState<HabitTimeOfDay>('morning');

  const todayStr = new Date().toISOString().split('T')[0];

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    addHabit({
      name: name.trim(),
      emoji,
      timeOfDay,
    });
    setName('');
    setShowAddModal(false);
  };

  const timeOfDayGroups: { key: HabitTimeOfDay; label: string; icon: React.ElementType }[] = [
    { key: 'morning', label: 'Morning Rituals', icon: Sun },
    { key: 'evening', label: 'Evening Routines', icon: Moon },
    { key: 'anytime', label: 'Anytime Habits', icon: Clock },
  ];

  return (
    <div className="space-y-6">
      {/* Header & Primary CTA */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-[#0e121a] border border-[#1c2433] p-5 rounded-2xl shadow-xl">
        <div>
          <h1 className="text-lg font-bold text-slate-100 font-sans flex items-center gap-2">
            <Flame className="w-5 h-5 text-amber-400" />
            Habit Tracker & Consistency Hub
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Build discipline with real streaks and daily habit logging.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl flex items-center gap-1.5 transition-all shadow-lg shadow-amber-500/20"
        >
          <Plus className="w-4 h-4" />
          <span>New Habit</span>
        </button>
      </div>

      {/* Habit Group Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {timeOfDayGroups.map(group => {
          const groupHabits = habits.filter(h => h.timeOfDay === group.key);
          const GroupIcon = group.icon;

          return (
            <div key={group.key} className="bg-[#0e121a] border border-[#1c2433] rounded-2xl p-5 shadow-xl space-y-4">
              <div className="flex items-center gap-2 pb-3 border-b border-[#1c2433] text-xs font-bold text-amber-400 font-mono">
                <GroupIcon className="w-4 h-4" />
                <span>{group.label}</span>
              </div>

              {groupHabits.length === 0 ? (
                <div className="text-center py-8 text-slate-500 text-xs font-mono">
                  No habits listed for this section.
                </div>
              ) : (
                <div className="space-y-3">
                  {groupHabits.map(habit => {
                    const log = getHabitLog(habit.id, todayStr);
                    const isDone = log?.status === 'done';

                    return (
                      <div
                        key={habit.id}
                        className="p-3.5 bg-[#151b26] border border-[#1c2433] hover:border-amber-500/30 rounded-xl transition-all flex items-center justify-between"
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-xl">{habit.emoji}</span>
                          <div>
                            <div className={`text-xs font-semibold ${isDone ? 'line-through text-slate-500' : 'text-slate-200'}`}>
                              {habit.name}
                            </div>
                            <div className="text-[10px] font-mono text-amber-400/90 mt-0.5 flex items-center gap-1">
                              <Award className="w-3 h-3 text-amber-400" />
                              <span>{habit.currentStreak} day streak (Best: {habit.longestStreak})</span>
                            </div>
                          </div>
                        </div>

                        <button
                          onClick={() => logHabit(habit.id, todayStr, isDone ? 'missed' : 'done')}
                          className={`p-2 rounded-xl transition-all ${
                            isDone
                              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                              : 'bg-[#07090e] border border-[#1c2433] text-slate-400 hover:text-amber-400 hover:border-amber-500/40'
                          }`}
                        >
                          <Check className="w-4 h-4" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Add Habit Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <form onSubmit={handleAddSubmit} className="bg-[#0e121a] border border-[#1c2433] rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-4">
            <h3 className="text-sm font-bold text-slate-100 font-sans flex items-center gap-2">
              <Flame className="w-4 h-4 text-amber-400" />
              Create New Habit
            </h3>

            <div>
              <label className="text-[10px] font-mono text-slate-400 block mb-1">Habit Title</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Read 20 Pages, Drink 3L Water"
                className="w-full bg-[#151b26] border border-[#1c2433] rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-amber-500/40"
                autoFocus
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] font-mono text-slate-400 block mb-1">Emoji Icon</label>
                <input
                  type="text"
                  value={emoji}
                  onChange={(e) => setEmoji(e.target.value)}
                  className="w-full bg-[#151b26] border border-[#1c2433] rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none text-center"
                />
              </div>

              <div>
                <label className="text-[10px] font-mono text-slate-400 block mb-1">Time of Day</label>
                <select
                  value={timeOfDay}
                  onChange={(e) => setTimeOfDay(e.target.value as HabitTimeOfDay)}
                  className="w-full bg-[#151b26] border border-[#1c2433] rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none font-mono"
                >
                  <option value="morning">Morning</option>
                  <option value="evening">Evening</option>
                  <option value="anytime">Anytime</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 text-xs font-mono text-slate-400 hover:text-slate-200"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl font-mono shadow-md"
              >
                Save Habit
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
