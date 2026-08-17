import React, { createContext, useContext, useState, useEffect } from 'react';
import { LifeTask, LifeList, LifeTag, TaskStatus, TaskPriority } from '../types';

interface TasksContextType {
  tasks: LifeTask[];
  lists: LifeList[];
  tags: LifeTag[];
  addTask: (task: Partial<LifeTask>) => LifeTask;
  updateTask: (id: string, updates: Partial<LifeTask>) => void;
  deleteTask: (id: string) => void;
  completeTask: (id: string, mindset?: string, mindsetText?: string) => void;
  addList: (name: string) => void;
  addTag: (name: string, color: string) => void;
}

const STORAGE_KEY_TASKS = 'lifeos_tasks_v2';
const STORAGE_KEY_LISTS = 'lifeos_lists_v2';
const STORAGE_KEY_TAGS = 'lifeos_tags_v2';

const initialLists: LifeList[] = [
  { id: 'list-1', name: 'Pipeline', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'list-2', name: 'Must Do', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
];

const initialTags: LifeTag[] = [
  { id: 'tag-1', name: 'Work', color: '#8b5cf6' },
  { id: 'tag-2', name: 'Personal', color: '#06b6d4' },
  { id: 'tag-3', name: 'Health', color: '#10b981' },
];

const initialTasks: LifeTask[] = [
  {
    id: 'task-1',
    title: 'Review System Design architecture for LifeOS',
    description: 'Check offline-first sync pipeline & state management rules',
    status: 'in_progress',
    priority: 'P1',
    dueDate: new Date().toISOString().split('T')[0],
    listId: 'list-1',
    tags: ['tag-1'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'task-2',
    title: 'Complete morning 20-min focus session',
    description: 'Use LifeOS Clock Hub Pomodoro',
    status: 'todo',
    priority: 'P2',
    dueDate: new Date().toISOString().split('T')[0],
    listId: null, // Inbox
    tags: ['tag-2', 'tag-3'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
];

const TasksContext = createContext<TasksContextType | undefined>(undefined);

export const TasksProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [tasks, setTasks] = useState<LifeTask[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_TASKS);
    return saved ? JSON.parse(saved) : initialTasks;
  });

  const [lists, setLists] = useState<LifeList[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_LISTS);
    return saved ? JSON.parse(saved) : initialLists;
  });

  const [tags, setTags] = useState<LifeTag[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_TAGS);
    return saved ? JSON.parse(saved) : initialTags;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_TASKS, JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_LISTS, JSON.stringify(lists));
  }, [lists]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_TAGS, JSON.stringify(tags));
  }, [tags]);

  const addTask = (taskData: Partial<LifeTask>): LifeTask => {
    const newTask: LifeTask = {
      id: `task-${Date.now()}`,
      title: taskData.title || 'Untitled Task',
      description: taskData.description || '',
      status: taskData.status || 'todo',
      priority: taskData.priority || 'P4',
      dueDate: taskData.dueDate || new Date().toISOString().split('T')[0],
      listId: taskData.listId ?? null,
      tags: taskData.tags || [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      ...taskData,
    };
    setTasks(prev => [newTask, ...prev]);
    return newTask;
  };

  const updateTask = (id: string, updates: Partial<LifeTask>) => {
    setTasks(prev =>
      prev.map(t => (t.id === id ? { ...t, ...updates, updatedAt: new Date().toISOString() } : t))
    );
  };

  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const completeTask = (id: string, mindset?: string, mindsetText?: string) => {
    setTasks(prev =>
      prev.map(t => {
        if (t.id === id) {
          const isDone = t.status === 'done';
          return {
            ...t,
            status: isDone ? 'todo' : 'done',
            mindset: isDone ? undefined : (mindset || t.mindset),
            mindsetText: isDone ? undefined : (mindsetText !== undefined ? mindsetText : t.mindsetText),
            completedAt: isDone ? null : new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          };
        }
        return t;
      })
    );
  };

  const addList = (name: string) => {
    const newList: LifeList = {
      id: `list-${Date.now()}`,
      name,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setLists(prev => [...prev, newList]);
  };

  const addTag = (name: string, color: string) => {
    const newTag: LifeTag = {
      id: `tag-${Date.now()}`,
      name,
      color,
    };
    setTags(prev => [...prev, newTag]);
  };

  return (
    <TasksContext.Provider
      value={{
        tasks,
        lists,
        tags,
        addTask,
        updateTask,
        deleteTask,
        completeTask,
        addList,
        addTag,
      }}
    >
      {children}
    </TasksContext.Provider>
  );
};

export const useTasks = () => {
  const context = useContext(TasksContext);
  if (!context) {
    throw new Error('useTasks must be used within a TasksProvider');
  }
  return context;
};
