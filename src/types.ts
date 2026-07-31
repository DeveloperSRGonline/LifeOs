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
