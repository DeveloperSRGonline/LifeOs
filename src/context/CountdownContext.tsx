import React, { createContext, useContext, useState, useEffect } from 'react';
import { LifeCountdown, CountdownCategory } from '../types';

interface CountdownContextType {
  countdowns: LifeCountdown[];
  addCountdown: (data: Omit<LifeCountdown, 'id' | 'createdAt' | 'updatedAt'>) => LifeCountdown;
  updateCountdown: (id: string, updates: Partial<LifeCountdown>) => void;
  deleteCountdown: (id: string) => void;
  togglePin: (id: string) => void;
  toggleComplete: (id: string) => void;
}

const STORAGE_KEY_COUNTDOWNS = 'lifeos_countdowns_v1';

const DEFAULT_COUNTDOWNS: LifeCountdown[] = [
  {
    id: 'cd-1',
    title: 'Semester Finals / Tech Exam',
    description: 'System Design, DSA & Advanced Fullstack Architecture examinations',
    targetDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
    startDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    category: 'exam',
    emoji: '🎓',
    color: '#8b5cf6',
    isPinned: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'cd-2',
    title: 'Product Beta Launch v1.0',
    description: 'Public release on ProductHunt and community demo day',
    targetDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    startDate: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    category: 'launch',
    emoji: '🚀',
    color: '#06b6d4',
    isPinned: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'cd-3',
    title: 'Engineering Milestone Demo',
    description: 'Quarterly review presentation of LifeOS & syllabus roadmap',
    targetDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toISOString(),
    startDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    category: 'milestone',
    emoji: '⚡',
    color: '#f59e0b',
    isPinned: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
];

const CountdownContext = createContext<CountdownContextType | undefined>(undefined);

export const CountdownProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [countdowns, setCountdowns] = useState<LifeCountdown[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_COUNTDOWNS);
      return saved ? JSON.parse(saved) : DEFAULT_COUNTDOWNS;
    } catch {
      return DEFAULT_COUNTDOWNS;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_COUNTDOWNS, JSON.stringify(countdowns));
    } catch (e) {
      console.error('Failed to save countdowns to localStorage', e);
    }
  }, [countdowns]);

  const addCountdown = (data: Omit<LifeCountdown, 'id' | 'createdAt' | 'updatedAt'>): LifeCountdown => {
    const newCountdown: LifeCountdown = {
      id: `cd-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      startDate: data.startDate || new Date().toISOString(),
      ...data,
    };

    setCountdowns(prev => [newCountdown, ...prev]);
    return newCountdown;
  };

  const updateCountdown = (id: string, updates: Partial<LifeCountdown>) => {
    setCountdowns(prev =>
      prev.map(c =>
        c.id === id
          ? { ...c, ...updates, updatedAt: new Date().toISOString() }
          : c
      )
    );
  };

  const deleteCountdown = (id: string) => {
    setCountdowns(prev => prev.filter(c => c.id !== id));
  };

  const togglePin = (id: string) => {
    setCountdowns(prev =>
      prev.map(c => (c.id === id ? { ...c, isPinned: !c.isPinned } : c))
    );
  };

  const toggleComplete = (id: string) => {
    setCountdowns(prev =>
      prev.map(c => (c.id === id ? { ...c, isCompleted: !c.isCompleted } : c))
    );
  };

  return (
    <CountdownContext.Provider
      value={{
        countdowns,
        addCountdown,
        updateCountdown,
        deleteCountdown,
        togglePin,
        toggleComplete,
      }}
    >
      {children}
    </CountdownContext.Provider>
  );
};

export const useCountdown = () => {
  const context = useContext(CountdownContext);
  if (!context) {
    throw new Error('useCountdown must be used within a CountdownProvider');
  }
  return context;
};
