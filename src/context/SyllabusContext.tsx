import React, { createContext, useContext, useState, useEffect, useMemo, ReactNode } from 'react';
import confetti from 'canvas-confetti';
import { SYLLABUS_DATA } from '../data/syllabusData';
import { Module, CompletionLog, DailyActivity, UserPreferences } from '../types';

interface SyllabusContextType {
  modules: Module[];
  completedTaskIds: Set<string>;
  bookmarkedTaskIds: Set<string>;
  taskNotes: Record<string, string>;
  logs: CompletionLog[];
  userPrefs: UserPreferences;
  collapsedModules: Set<string>;
  
  // Actions
  toggleTaskCompletion: (taskId: string, taskTitle: string, sectionId: string, sectionTitle: string, moduleId: string, moduleTitle: string) => void;
  toggleBookmark: (taskId: string) => void;
  setTaskNote: (taskId: string, note: string) => void;
  toggleModuleCollapse: (moduleId: string) => void;
  expandAllModules: () => void;
  collapseAllModules: () => void;
  updateUserPrefs: (prefs: Partial<UserPreferences>) => void;
  logManualActivity: (taskId: string, taskTitle: string, sectionId: string, sectionTitle: string, moduleId: string, moduleTitle: string, dateString: string) => void;
  resetAllProgress: () => void;
  exportDataJSON: () => string;
  importDataJSON: (jsonString: string) => boolean;

  // Derived Stats
  totalTasksCount: number;
  completedTasksCount: number;
  overallPercentage: number;
  streakStats: {
    currentStreak: number;
    longestStreak: number;
    totalActiveDays: number;
    totalCompleted: number;
  };
  heatmapData: { date: string; count: number; logs: CompletionLog[]; level: number }[];
  velocityStats: {
    tasksPerDayLast7: number;
    tasksPerDayLast30: number;
    estimatedCompletionDate: string | null;
    remainingTasks: number;
  };
  getModuleProgress: (moduleId: string) => { completed: number; total: number; percentage: number };
}

const SyllabusContext = createContext<SyllabusContextType | undefined>(undefined);

const LOCAL_STORAGE_KEYS = {
  COMPLETED: 'master_syllabus_completed_v1',
  BOOKMARKS: 'master_syllabus_bookmarks_v1',
  NOTES: 'master_syllabus_notes_v1',
  LOGS: 'master_syllabus_logs_v1',
  COLLAPSED: 'master_syllabus_collapsed_v1',
  PREFS: 'master_syllabus_prefs_v1',
};

export const SyllabusProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [completedTaskIds, setCompletedTaskIds] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.COMPLETED);
      return saved ? new Set(JSON.parse(saved)) : new Set();
    } catch {
      return new Set();
    }
  });

  const [bookmarkedTaskIds, setBookmarkedTaskIds] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.BOOKMARKS);
      return saved ? new Set(JSON.parse(saved)) : new Set();
    } catch {
      return new Set();
    }
  });

  const [taskNotes, setTaskNotes] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.NOTES);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [logs, setLogs] = useState<CompletionLog[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.LOGS);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [collapsedModules, setCollapsedModules] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.COLLAPSED);
      return saved ? new Set(JSON.parse(saved)) : new Set(SYLLABUS_DATA.slice(2).map(m => m.id));
    } catch {
      return new Set(SYLLABUS_DATA.slice(2).map(m => m.id));
    }
  });

  const [userPrefs, setUserPrefs] = useState<UserPreferences>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.PREFS);
      return saved ? JSON.parse(saved) : { studyHoursPerDay: 3, collapsedModules: [] };
    } catch {
      return { studyHoursPerDay: 3, collapsedModules: [] };
    }
  });

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEYS.COMPLETED, JSON.stringify(Array.from(completedTaskIds)));
  }, [completedTaskIds]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEYS.BOOKMARKS, JSON.stringify(Array.from(bookmarkedTaskIds)));
  }, [bookmarkedTaskIds]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEYS.NOTES, JSON.stringify(taskNotes));
  }, [taskNotes]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEYS.LOGS, JSON.stringify(logs));
  }, [logs]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEYS.COLLAPSED, JSON.stringify(Array.from(collapsedModules)));
  }, [collapsedModules]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEYS.PREFS, JSON.stringify(userPrefs));
  }, [userPrefs]);

  // Total tasks memo
  const allTasksList = useMemo(() => {
    const list: { taskId: string; moduleId: string; sectionId: string }[] = [];
    SYLLABUS_DATA.forEach(mod => {
      mod.sections.forEach(sec => {
        sec.topics.forEach(top => {
          top.tasks.forEach(t => {
            list.push({ taskId: t.id, moduleId: mod.id, sectionId: sec.id });
          });
        });
      });
    });
    return list;
  }, []);

  const totalTasksCount = allTasksList.length;
  const completedTasksCount = completedTaskIds.size;
  const overallPercentage = totalTasksCount > 0 ? Math.round((completedTasksCount / totalTasksCount) * 100) : 0;

  const triggerConfetti = () => {
    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.8 },
        colors: ['#26a641', '#39d353', '#006d32', '#6ee7b7'],
      });
    } catch {
      // ignore if confetti fails
    }
  };

  const formatDateString = (d: Date) => {
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const toggleTaskCompletion = (
    taskId: string,
    taskTitle: string,
    sectionId: string,
    sectionTitle: string,
    moduleId: string,
    moduleTitle: string
  ) => {
    const isCurrentlyCompleted = completedTaskIds.has(taskId);
    const newSet = new Set(completedTaskIds);
    const today = formatDateString(new Date());

    if (isCurrentlyCompleted) {
      newSet.delete(taskId);
      const newLog: CompletionLog = {
        id: `log-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
        taskId,
        taskTitle,
        sectionId,
        sectionTitle,
        moduleId,
        moduleTitle,
        timestamp: Date.now(),
        dateString: today,
        action: 'uncompleted',
      };
      setLogs(prev => [newLog, ...prev]);
    } else {
      newSet.add(taskId);
      const newLog: CompletionLog = {
        id: `log-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
        taskId,
        taskTitle,
        sectionId,
        sectionTitle,
        moduleId,
        moduleTitle,
        timestamp: Date.now(),
        dateString: today,
        action: 'completed',
      };
      setLogs(prev => [newLog, ...prev]);

      // Celebrate milestones!
      if (newSet.size % 5 === 0 || newSet.size === totalTasksCount) {
        triggerConfetti();
      }
    }

    setCompletedTaskIds(newSet);
  };

  const logManualActivity = (
    taskId: string,
    taskTitle: string,
    sectionId: string,
    sectionTitle: string,
    moduleId: string,
    moduleTitle: string,
    dateString: string
  ) => {
    const newSet = new Set(completedTaskIds);
    newSet.add(taskId);
    setCompletedTaskIds(newSet);

    const newLog: CompletionLog = {
      id: `log-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      taskId,
      taskTitle,
      sectionId,
      sectionTitle,
      moduleId,
      moduleTitle,
      timestamp: new Date(dateString).getTime() || Date.now(),
      dateString,
      action: 'completed',
    };
    setLogs(prev => [newLog, ...prev]);
  };

  const toggleBookmark = (taskId: string) => {
    const newSet = new Set(bookmarkedTaskIds);
    if (newSet.has(taskId)) {
      newSet.delete(taskId);
    } else {
      newSet.add(taskId);
    }
    setBookmarkedTaskIds(newSet);
  };

  const setTaskNote = (taskId: string, note: string) => {
    setTaskNotes(prev => {
      if (!note.trim()) {
        const copy = { ...prev };
        delete copy[taskId];
        return copy;
      }
      return { ...prev, [taskId]: note };
    });
  };

  const toggleModuleCollapse = (moduleId: string) => {
    setCollapsedModules(prev => {
      const copy = new Set(prev);
      if (copy.has(moduleId)) {
        copy.delete(moduleId);
      } else {
        copy.add(moduleId);
      }
      return copy;
    });
  };

  const expandAllModules = () => {
    setCollapsedModules(new Set());
  };

  const collapseAllModules = () => {
    setCollapsedModules(new Set(SYLLABUS_DATA.map(m => m.id)));
  };

  const updateUserPrefs = (prefs: Partial<UserPreferences>) => {
    setUserPrefs(prev => ({ ...prev, ...prefs }));
  };

  const resetAllProgress = () => {
    setCompletedTaskIds(new Set());
    setBookmarkedTaskIds(new Set());
    setTaskNotes({});
    setLogs([]);
    localStorage.removeItem(LOCAL_STORAGE_KEYS.COMPLETED);
    localStorage.removeItem(LOCAL_STORAGE_KEYS.BOOKMARKS);
    localStorage.removeItem(LOCAL_STORAGE_KEYS.NOTES);
    localStorage.removeItem(LOCAL_STORAGE_KEYS.LOGS);
  };

  const exportDataJSON = () => {
    let countdownsData: any[] = [];
    try {
      const savedCd = localStorage.getItem('lifeos_countdowns_v1');
      if (savedCd) countdownsData = JSON.parse(savedCd);
    } catch {}

    const exportObj = {
      version: '1.1',
      exportedAt: new Date().toISOString(),
      completedTaskIds: Array.from(completedTaskIds),
      bookmarkedTaskIds: Array.from(bookmarkedTaskIds),
      taskNotes,
      logs,
      userPrefs,
      countdowns: countdownsData,
    };
    return JSON.stringify(exportObj, null, 2);
  };

  const importDataJSON = (jsonString: string): boolean => {
    try {
      const parsed = JSON.parse(jsonString);
      if (Array.isArray(parsed.completedTaskIds)) {
        setCompletedTaskIds(new Set(parsed.completedTaskIds));
      }
      if (Array.isArray(parsed.bookmarkedTaskIds)) {
        setBookmarkedTaskIds(new Set(parsed.bookmarkedTaskIds));
      }
      if (parsed.taskNotes && typeof parsed.taskNotes === 'object') {
        setTaskNotes(parsed.taskNotes);
      }
      if (Array.isArray(parsed.logs)) {
        setLogs(parsed.logs);
      }
      if (parsed.userPrefs && typeof parsed.userPrefs === 'object') {
        setUserPrefs(parsed.userPrefs);
      }
      if (Array.isArray(parsed.countdowns)) {
        localStorage.setItem('lifeos_countdowns_v1', JSON.stringify(parsed.countdowns));
      }
      return true;
    } catch (e) {
      console.error('Import failed:', e);
      return false;
    }
  };

  // Heatmap dataset (365 days)
  const heatmapData = useMemo(() => {
    const dateMap: Record<string, CompletionLog[]> = {};
    logs.forEach(log => {
      if (log.action === 'completed') {
        if (!dateMap[log.dateString]) {
          dateMap[log.dateString] = [];
        }
        dateMap[log.dateString].push(log);
      }
    });

    const days: { date: string; count: number; logs: CompletionLog[]; level: number }[] = [];
    const today = new Date();

    // 364 days back + today = 365 days
    for (let i = 364; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const ds = formatDateString(d);
      const dayLogs = dateMap[ds] || [];
      const count = dayLogs.length;

      let level = 0;
      if (count === 1) level = 1;
      else if (count >= 2 && count <= 3) level = 2;
      else if (count >= 4 && count <= 5) level = 3;
      else if (count >= 6) level = 4;

      days.push({
        date: ds,
        count,
        logs: dayLogs,
        level,
      });
    }

    return days;
  }, [logs]);

  // Streak calculation
  const streakStats = useMemo(() => {
    const activeDates = new Set<string>();
    logs.forEach(l => {
      if (l.action === 'completed') {
        activeDates.add(l.dateString);
      }
    });

    const sortedDates = Array.from(activeDates).sort((a, b) => b.localeCompare(a));
    const totalActiveDays = activeDates.size;
    const todayStr = formatDateString(new Date());
    const yesterdayDate = new Date();
    yesterdayDate.setDate(yesterdayDate.getDate() - 1);
    const yesterdayStr = formatDateString(yesterdayDate);

    let currentStreak = 0;
    let checkDate = new Date();

    // If active today, start checking from today. If not active today but active yesterday, start from yesterday.
    if (activeDates.has(todayStr)) {
      checkDate = new Date();
    } else if (activeDates.has(yesterdayStr)) {
      checkDate = yesterdayDate;
    } else {
      currentStreak = 0;
    }

    if (activeDates.has(todayStr) || activeDates.has(yesterdayStr)) {
      while (true) {
        const ds = formatDateString(checkDate);
        if (activeDates.has(ds)) {
          currentStreak++;
          checkDate.setDate(checkDate.getDate() - 1);
        } else {
          break;
        }
      }
    }

    // Longest streak calculation
    let maxStreak = 0;
    let tempStreak = 0;
    const allAscending = Array.from(activeDates).sort((a, b) => a.localeCompare(b));

    if (allAscending.length > 0) {
      tempStreak = 1;
      maxStreak = 1;
      for (let i = 1; i < allAscending.length; i++) {
        const prev = new Date(allAscending[i - 1]);
        const curr = new Date(allAscending[i]);
        const diffTime = curr.getTime() - prev.getTime();
        const diffDays = Math.round(diffTime / (1000 * 3600 * 24));

        if (diffDays === 1) {
          tempStreak++;
          if (tempStreak > maxStreak) maxStreak = tempStreak;
        } else {
          tempStreak = 1;
        }
      }
    }

    return {
      currentStreak,
      longestStreak: maxStreak,
      totalActiveDays,
      totalCompleted: completedTaskIds.size,
    };
  }, [logs, completedTaskIds]);

  // Velocity Stats calculation
  const velocityStats = useMemo(() => {
    const today = new Date();
    const last7Days: string[] = [];
    const last30Days: string[] = [];

    for (let i = 0; i < 7; i++) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      last7Days.push(formatDateString(d));
    }

    for (let i = 0; i < 30; i++) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      last30Days.push(formatDateString(d));
    }

    const logsLast7 = logs.filter(l => l.action === 'completed' && last7Days.includes(l.dateString)).length;
    const logsLast30 = logs.filter(l => l.action === 'completed' && last30Days.includes(l.dateString)).length;

    const tasksPerDayLast7 = Number((logsLast7 / 7).toFixed(1));
    const tasksPerDayLast30 = Number((logsLast30 / 30).toFixed(1));

    const remainingTasks = Math.max(0, totalTasksCount - completedTasksCount);

    let estimatedCompletionDate: string | null = null;
    const velocity = tasksPerDayLast7 > 0 ? tasksPerDayLast7 : (tasksPerDayLast30 > 0 ? tasksPerDayLast30 : 2);

    if (remainingTasks > 0 && velocity > 0) {
      const daysNeeded = Math.ceil(remainingTasks / velocity);
      const target = new Date();
      target.setDate(target.getDate() + daysNeeded);
      estimatedCompletionDate = target.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    } else if (remainingTasks === 0) {
      estimatedCompletionDate = 'Completed! 🎉';
    }

    return {
      tasksPerDayLast7,
      tasksPerDayLast30,
      estimatedCompletionDate,
      remainingTasks,
    };
  }, [logs, totalTasksCount, completedTasksCount]);

  const getModuleProgress = (moduleId: string) => {
    const targetModule = SYLLABUS_DATA.find(m => m.id === moduleId);
    if (!targetModule) return { completed: 0, total: 0, percentage: 0 };

    let total = 0;
    let completed = 0;

    targetModule.sections.forEach(sec => {
      sec.topics.forEach(top => {
        top.tasks.forEach(t => {
          total++;
          if (completedTaskIds.has(t.id)) {
            completed++;
          }
        });
      });
    });

    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { completed, total, percentage };
  };

  return (
    <SyllabusContext.Provider
      value={{
        modules: SYLLABUS_DATA,
        completedTaskIds,
        bookmarkedTaskIds,
        taskNotes,
        logs,
        userPrefs,
        collapsedModules,
        toggleTaskCompletion,
        toggleBookmark,
        setTaskNote,
        toggleModuleCollapse,
        expandAllModules,
        collapseAllModules,
        updateUserPrefs,
        logManualActivity,
        resetAllProgress,
        exportDataJSON,
        importDataJSON,
        totalTasksCount,
        completedTasksCount,
        overallPercentage,
        streakStats,
        heatmapData,
        velocityStats,
        getModuleProgress,
      }}
    >
      {children}
    </SyllabusContext.Provider>
  );
};

export const useSyllabus = () => {
  const context = useContext(SyllabusContext);
  if (!context) {
    throw new Error('useSyllabus must be used within a SyllabusProvider');
  }
  return context;
};
