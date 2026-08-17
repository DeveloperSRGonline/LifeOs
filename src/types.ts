export interface Task {
  id: string;
  title: string;
  description?: string;
  tags?: string[];
}

export interface Topic {
  id: string;
  title: string;
  description?: string;
  tasks: Task[];
}

export interface Section {
  id: string;
  title: string;
  topics: Topic[];
}

export interface Module {
  id: string;
  moduleNumber: number;
  title: string;
  subtitle: string;
  iconName: string;
  badge: string;
  estimatedHours: number;
  sections: Section[];
}

export interface CompletionLog {
  id: string;
  taskId: string;
  taskTitle: string;
  sectionId: string;
  sectionTitle: string;
  moduleId: string;
  moduleTitle: string;
  timestamp: number;
  dateString: string; // YYYY-MM-DD
  action: 'completed' | 'uncompleted';
}

export interface DailyActivity {
  date: string; // YYYY-MM-DD
  count: number;
  logs: CompletionLog[];
}

export interface UserPreferences {
  studyHoursPerDay: number;
  targetDate?: string;
  collapsedModules: string[];
}

// ==========================================
// LifeOS Core Types (V2 Integration)
// ==========================================

export type TaskStatus = 'todo' | 'in_progress' | 'done' | 'wont_do';
export type TaskPriority = 'P1' | 'P2' | 'P3' | 'P4';

export interface LifeTask {
  id: string;
  userId?: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate?: string; // ISO / YYYY-MM-DD
  reminderAt?: string;
  listId?: string | null; // null = Inbox
  parentTaskId?: string | null;
  tags?: string[];
  recurrenceRule?: string | null;
  attachments?: { url: string; name: string; type: string }[];
  order?: number;
  mindset?: string;
  mindsetText?: string;
  completedAt?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface LifeListColumn {
  id: string;
  name: string;
  order: number;
}

export interface LifeList {
  id: string;
  userId?: string;
  name: string;
  columns?: LifeListColumn[];
  createdAt: string;
  updatedAt: string;
}

export interface LifeTag {
  id: string;
  userId?: string;
  name: string;
  color: string;
}

export type HabitTimeOfDay = 'morning' | 'evening' | 'anytime';
export type HabitGoalType = 'boolean' | 'numeric';

export interface LifeHabit {
  id: string;
  userId?: string;
  name: string;
  emoji: string;
  timeOfDay: HabitTimeOfDay;
  recurrenceRule?: string; // RRULE or daily/weekly
  goalType: HabitGoalType;
  goalTarget?: number;
  goalUnit?: string;
  startDate: string; // YYYY-MM-DD
  targetDaysPerWeek?: number;
  reminderTimes?: string[]; // HH:mm
  stackAfterHabitId?: string | null;
  currentStreak: number;
  longestStreak: number;
  isArchived: boolean;
  createdAt: string;
  updatedAt: string;
}

export type HabitLogStatus = 'done' | 'skipped' | 'missed';

export interface HabitLog {
  id: string;
  habitId: string;
  userId?: string;
  date: string; // YYYY-MM-DD
  status: HabitLogStatus;
  progressValue?: number;
  createdAt: string;
}

export type ClockType = 'stopwatch' | 'timer' | 'countdown' | 'pomodoro' | 'focus';

export interface ClockSession {
  id: string;
  userId?: string;
  type: ClockType;
  startedAt: string;
  endedAt: string;
  durationSeconds: number;
  linkedTaskId?: string | null;
  laps?: number[]; // seconds per lap (stopwatch)
  satisfactionRating?: number; // 1-5 (pomodoro/focus)
  note?: string;
  completed: boolean;
  createdAt: string;
}

export interface LifeNote {
  id: string;
  userId?: string;
  title: string;
  content: string;
  sourceTaskId?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface LectureNote {
  id: string;
  projectId: string;
  title: string;
  topic: string;
  content: string; // text content with heading, bullet points, code snippets
  createdAt: string;
  updatedAt: string;
}

export interface LifeProject {
  id: string;
  title: string;
  description?: string;
  lectures: LectureNote[];
  createdAt: string;
  updatedAt: string;
}

export type CountdownCategory = 'deadline' | 'exam' | 'launch' | 'goal' | 'event' | 'personal' | 'milestone';

export interface LifeCountdown {
  id: string;
  title: string;
  description?: string;
  targetDate: string; // ISO format or YYYY-MM-DDTHH:mm
  startDate?: string; // For progress calculation
  category: CountdownCategory;
  color?: string; // Hex or tailwind preset
  emoji?: string;
  isPinned?: boolean;
  isCompleted?: boolean;
  createdAt: string;
  updatedAt: string;
}


