import React, { createContext, useContext, useState, useEffect } from 'react';
import { ClockSession, ClockType } from '../types';

interface ClockContextType {
  sessions: ClockSession[];
  activeType: ClockType;
  setActiveType: (type: ClockType) => void;
  isTimerRunning: boolean;
  setIsTimerRunning: (running: boolean) => void;
  activeTargetTask: { id: string; title: string } | null;
  setTimerTarget: (id: string, title: string) => void;
  secondsLeft: Record<ClockType, number>;
  setSecondsLeft: React.Dispatch<React.SetStateAction<Record<ClockType, number>>>;
  addSession: (session: Partial<ClockSession>) => ClockSession;
  resetTimer: (type?: ClockType) => void;
  customDurations: Record<ClockType, number>;
  setCustomDurations: React.Dispatch<React.SetStateAction<Record<ClockType, number>>>;
  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean) => void;
  autoStartBreaks: boolean;
  setAutoStartBreaks: (auto: boolean) => void;
  showRatingModal: boolean;
  setShowRatingModal: (show: boolean) => void;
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
  const [activeTargetTask, setActiveTargetTask] = useState<{ id: string; title: string } | null>(null);
  const [showRatingModal, setShowRatingModal] = useState<boolean>(false);

  const [customDurations, setCustomDurations] = useState<Record<ClockType, number>>(() => {
    const saved = localStorage.getItem('lifeos_clock_custom_durations');
    return saved ? JSON.parse(saved) : {
      pomodoro: 25,
      focus: 50,
      timer: 15,
      countdown: 10,
      stopwatch: 0,
    };
  });

  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
    return localStorage.getItem('lifeos_clock_sound') !== 'false';
  });

  const [autoStartBreaks, setAutoStartBreaks] = useState<boolean>(() => {
    return localStorage.getItem('lifeos_clock_autobreak') === 'true';
  });

  const [secondsLeft, setSecondsLeft] = useState<Record<ClockType, number>>(() => ({
    pomodoro: (customDurations.pomodoro || 25) * 60,
    focus: (customDurations.focus || 50) * 60,
    timer: (customDurations.timer || 15) * 60,
    countdown: (customDurations.countdown || 10) * 60,
    stopwatch: 0,
  }));

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_CLOCK_SESSIONS, JSON.stringify(sessions));
  }, [sessions]);

  useEffect(() => {
    localStorage.setItem('lifeos_clock_custom_durations', JSON.stringify(customDurations));
  }, [customDurations]);

  useEffect(() => {
    localStorage.setItem('lifeos_clock_sound', String(soundEnabled));
  }, [soundEnabled]);

  useEffect(() => {
    localStorage.setItem('lifeos_clock_autobreak', String(autoStartBreaks));
  }, [autoStartBreaks]);

  const playAlertSound = () => {
    if (!soundEnabled) return;
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.6);
    } catch (e) {
      console.log('Audio playback not supported or blocked');
    }
  };

  // Global background ticker interval
  useEffect(() => {
    let interval: any = null;
    if (isTimerRunning) {
      interval = setInterval(() => {
        setSecondsLeft((prev) => {
          const currentSecs = prev[activeType];
          if (activeType === 'stopwatch') {
            return { ...prev, stopwatch: currentSecs + 1 };
          }
          if (currentSecs <= 1) {
            clearInterval(interval);
            setIsTimerRunning(false);
            playAlertSound();
            if (activeType === 'pomodoro' || activeType === 'focus') {
              setShowRatingModal(true);
            } else {
              addSession({
                type: activeType,
                durationSeconds: (customDurations[activeType] || 0) * 60,
                completed: true,
              });
            }
            return { ...prev, [activeType]: 0 };
          }
          return { ...prev, [activeType]: currentSecs - 1 };
        });
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, activeType, customDurations, soundEnabled]);

  const resetTimer = (type?: ClockType) => {
    const targetType = type || activeType;
    setIsTimerRunning(false);
    setSecondsLeft(prev => ({
      ...prev,
      [targetType]: (customDurations[targetType] || 0) * 60
    }));
  };

  const setTimerTarget = (id: string, title: string) => {
    if (!id) {
      setActiveTargetTask(null);
      return;
    }
    setActiveTargetTask({ id, title });
    setIsTimerRunning(true);
  };

  const addSession = (sessionData: Partial<ClockSession>): ClockSession => {
    const newSession: ClockSession = {
      id: `session-${Date.now()}`,
      type: sessionData.type || activeType,
      startedAt: sessionData.startedAt || new Date().toISOString(),
      endedAt: new Date().toISOString(),
      durationSeconds: sessionData.durationSeconds || 1500,
      linkedTaskId: activeTargetTask?.id || null,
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
        activeTargetTask,
        setTimerTarget,
        secondsLeft,
        setSecondsLeft,
        addSession,
        resetTimer,
        customDurations,
        setCustomDurations,
        soundEnabled,
        setSoundEnabled,
        autoStartBreaks,
        setAutoStartBreaks,
        showRatingModal,
        setShowRatingModal,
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
