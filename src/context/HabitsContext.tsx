import React, { createContext, useContext, useState, useEffect } from 'react';
import { LifeHabit, HabitLog, HabitLogStatus } from '../types';

interface HabitsContextType {
  habits: LifeHabit[];
  habitLogs: HabitLog[];
  addHabit: (habit: Partial<LifeHabit>) => LifeHabit;
  updateHabit: (id: string, updates: Partial<LifeHabit>) => void;
  deleteHabit: (id: string) => void;
  logHabit: (habitId: string, date: string, status: HabitLogStatus, progressValue?: number) => void;
  getHabitLog: (habitId: string, date: string) => HabitLog | undefined;
}

const STORAGE_KEY_HABITS = 'lifeos_habits_v2';
const STORAGE_KEY_HABIT_LOGS = 'lifeos_habit_logs_v2';

const initialHabits: LifeHabit[] = [
  {
    id: 'habit-1',
    name: 'Morning Hydration & Meditation',
    emoji: '💧',
    timeOfDay: 'morning',
    goalType: 'numeric',
    goalTarget: 3,
    goalUnit: 'glasses',
    startDate: new Date().toISOString().split('T')[0],
    currentStreak: 4,
    longestStreak: 12,
    isArchived: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'habit-2',
    name: 'Read 20 Pages of Tech Book',
    emoji: '📚',
    timeOfDay: 'evening',
    goalType: 'boolean',
    startDate: new Date().toISOString().split('T')[0],
    currentStreak: 7,
    longestStreak: 14,
    isArchived: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'habit-3',
    name: '30-Min Workout / Gym',
    emoji: '🏋️‍♂️',
    timeOfDay: 'anytime',
    goalType: 'boolean',
    startDate: new Date().toISOString().split('T')[0],
    currentStreak: 2,
    longestStreak: 8,
    isArchived: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
];

const HabitsContext = createContext<HabitsContextType | undefined>(undefined);

export const HabitsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [habits, setHabits] = useState<LifeHabit[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_HABITS);
    return saved ? JSON.parse(saved) : initialHabits;
  });

  const [habitLogs, setHabitLogs] = useState<HabitLog[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_HABIT_LOGS);
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_HABITS, JSON.stringify(habits));
  }, [habits]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_HABIT_LOGS, JSON.stringify(habitLogs));
  }, [habitLogs]);

  const addHabit = (habitData: Partial<LifeHabit>): LifeHabit => {
    const newHabit: LifeHabit = {
      id: `habit-${Date.now()}`,
      name: habitData.name || 'New Habit',
      emoji: habitData.emoji || '✨',
      timeOfDay: habitData.timeOfDay || 'anytime',
      goalType: habitData.goalType || 'boolean',
      startDate: new Date().toISOString().split('T')[0],
      currentStreak: 0,
      longestStreak: 0,
      isArchived: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      ...habitData,
    };
    setHabits(prev => [newHabit, ...prev]);
    return newHabit;
  };

  const updateHabit = (id: string, updates: Partial<LifeHabit>) => {
    setHabits(prev =>
      prev.map(h => (h.id === id ? { ...h, ...updates, updatedAt: new Date().toISOString() } : h))
    );
  };

  const deleteHabit = (id: string) => {
    setHabits(prev => prev.filter(h => h.id !== id));
    setHabitLogs(prev => prev.filter(l => l.habitId !== id));
  };

  const logHabit = (habitId: string, date: string, status: HabitLogStatus, progressValue?: number) => {
    setHabitLogs(prev => {
      const existingIdx = prev.findIndex(l => l.habitId === habitId && l.date === date);
      if (existingIdx >= 0) {
        const updated = [...prev];
        updated[existingIdx] = {
          ...updated[existingIdx],
          status,
          progressValue,
        };
        return updated;
      } else {
        const newLog: HabitLog = {
          id: `log-${Date.now()}`,
          habitId,
          date,
          status,
          progressValue,
          createdAt: new Date().toISOString(),
        };
        return [...prev, newLog];
      }
    });

    // Recalculate streak
    if (status === 'done') {
      setHabits(prev =>
        prev.map(h => {
          if (h.id === habitId) {
            const nextStreak = h.currentStreak + 1;
            return {
              ...h,
              currentStreak: nextStreak,
              longestStreak: Math.max(nextStreak, h.longestStreak),
            };
          }
          return h;
        })
      );
    }
  };

  const getHabitLog = (habitId: string, date: string) => {
    return habitLogs.find(l => l.habitId === habitId && l.date === date);
  };

  return (
    <HabitsContext.Provider
      value={{
        habits,
        habitLogs,
        addHabit,
        updateHabit,
        deleteHabit,
        logHabit,
        getHabitLog,
      }}
    >
      {children}
    </HabitsContext.Provider>
  );
};

export const useHabits = () => {
  const context = useContext(HabitsContext);
  if (!context) {
    throw new Error('useHabits must be used within a HabitsProvider');
  }
  return context;
};
