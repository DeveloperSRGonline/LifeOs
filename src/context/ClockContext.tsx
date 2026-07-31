import React, { createContext, useContext, useState, useEffect } from 'react';
import { ClockSession, ClockType } from '../types';

interface ClockContextType {
  sessions: ClockSession[];
  activeType: ClockType;
  setActiveType: (type: ClockType) => void;
  isTimerRunning: boolean;
  setIsTimerRunning: (running: boolean) => void;
  addSession: (session: Partial<ClockSession>) => ClockSession;
}

const STORAGE_KEY_CLOCK_SESSIONS = 'lifeos_clock_sessions_v2';

const ClockContext = createContext<ClockContextType | undefined>(undefined);

export const ClockProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [sessions, setSessions] = useState<ClockSession[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_CLOCK_SESSIONS);
    return saved ? JSON.parse(saved) : [];
  });

  const [activeType, setActiveType] = useState<ClockType>('pomodoro');
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_CLOCK_SESSIONS, JSON.stringify(sessions));
  }, [sessions]);

  const addSession = (sessionData: Partial<ClockSession>): ClockSession => {
    const newSession: ClockSession = {
      id: `session-${Date.now()}`,
      type: sessionData.type || activeType,
      startedAt: sessionData.startedAt || new Date().toISOString(),
      endedAt: new Date().toISOString(),
      durationSeconds: sessionData.durationSeconds || 1500,
      completed: sessionData.completed ?? true,
      createdAt: new Date().toISOString(),
      ...sessionData,
    };
    setSessions(prev => [newSession, ...prev]);
    return newSession;
  };

  return (
    <ClockContext.Provider
      value={{
        sessions,
        activeType,
        setActiveType,
        isTimerRunning,
        setIsTimerRunning,
        addSession,
      }}
    >
      {children}
    </ClockContext.Provider>
  );
};

export const useClock = () => {
  const context = useContext(ClockContext);
  if (!context) {
    throw new Error('useClock must be used within a ClockProvider');
  }
  return context;
};
