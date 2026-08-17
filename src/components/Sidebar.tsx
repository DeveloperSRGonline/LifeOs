import React, { useState, useEffect } from 'react';
import { 
  Calendar,
  Inbox,
  CalendarDays,
  Kanban,
  Flame,
  Clock,
  BookOpen,
  Star,
  FileText,
  BarChart3,
  Grid,
  ClipboardList,
  Settings,
  Database,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Search,
  FolderKanban,
  Hourglass
} from 'lucide-react';
import { useSyllabus } from '../context/SyllabusContext';
import { AppVisibilityConfig } from './SettingsView';

export type NavFeature = 
  | 'today' 
  | 'inbox' 
  | 'next7' 
  | 'tasks' 
  | 'projects'
  | 'habits' 
  | 'clock' 
  | 'countdowns'
  | 'syllabus' 
  | 'bookmarks' 
  | 'notes' 
  | 'analytics' 
  | 'eisenhower' 
  | 'review' 
  | 'settings' 
  | 'backup';

interface SidebarProps {
  activeFeature: NavFeature;
  setActiveFeature: (feature: NavFeature) => void;
  isCollapsed: boolean;
  setIsCollapsed: (collapsed: boolean | ((prev: boolean) => boolean)) => void;
  onOpenSpotlight?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeFeature,
  setActiveFeature,
  isCollapsed,
  setIsCollapsed,
  onOpenSpotlight,
}) => {
  const { overallPercentage, bookmarkedTaskIds, taskNotes, streakStats } = useSyllabus();

  const notesCount = Object.values(taskNotes).filter(n => n?.trim()).length;
  const bookmarksCount = bookmarkedTaskIds.size;

  // Track app feature visibility preferences
  const [visibility, setVisibility] = useState<AppVisibilityConfig>(() => {
    try {
      const saved = localStorage.getItem('lifeos_settings_visibility');
      return saved ? JSON.parse(saved) : {
        showHabits: true,
        showClock: true,
        showCountdowns: true,
        showRoadmap: true,
        showBookmarks: true,
        showNotes: true,
        showAnalytics: true,
        showEisenhower: true,
        showReview: true,
      };
    } catch {
      return {
        showHabits: true,
        showClock: true,
        showCountdowns: true,
        showRoadmap: true,
        showBookmarks: true,
        showNotes: true,
        showAnalytics: true,
        showEisenhower: true,
        showReview: true,
      };
    }
  });

  useEffect(() => {
    const handleSettingsUpdate = () => {
      try {
        const saved = localStorage.getItem('lifeos_settings_visibility');
        if (saved) setVisibility(JSON.parse(saved));
      } catch {
        // fallback
      }
    };
    window.addEventListener('lifeos_settings_updated', handleSettingsUpdate);
    return () => window.removeEventListener('lifeos_settings_updated', handleSettingsUpdate);
  }, []);

  interface NavItem {
    id: NavFeature;
    label: string;
    icon: React.ElementType;
    badge?: string | number | null;
    visible?: boolean;
  }

  interface NavGroup {
    title?: string;
    items: NavItem[];
  }

  const rawNavGroups: NavGroup[] = [
    {
      items: [
        { id: 'today', label: 'Today', icon: Calendar, visible: true },
        { id: 'inbox', label: 'Inbox', icon: Inbox, visible: true },
        { id: 'next7', label: 'Next 7 Days', icon: CalendarDays, visible: true },
      ]
    },
    {
      title: 'PRODUCTIVITY',
      items: [
        { id: 'tasks', label: 'Task Boards', icon: Kanban, visible: true },
        { id: 'habits', label: 'Habit Tracker', icon: Flame, badge: streakStats.currentStreak > 0 ? `${streakStats.currentStreak}d` : null, visible: visibility.showHabits },
        { id: 'clock', label: 'Clock Hub', icon: Clock, visible: visibility.showClock },
        { id: 'countdowns', label: 'Countdowns', icon: Hourglass, visible: visibility.showCountdowns },
      ]
    },
    {
      title: 'LEARNING & NOTES',
      items: [
        { id: 'projects', label: 'Projects & Lectures', icon: FolderKanban, visible: true },
        { id: 'syllabus', label: 'Roadmap', icon: BookOpen, visible: visibility.showRoadmap },
        { id: 'bookmarks', label: 'Bookmarks', icon: Star, badge: bookmarksCount > 0 ? bookmarksCount : null, visible: visibility.showBookmarks },
        { id: 'notes', label: 'Study Notes', icon: FileText, badge: notesCount > 0 ? notesCount : null, visible: visibility.showNotes },
      ]
    },
    {
      title: 'INSIGHTS & PLANNING',
      items: [
        { id: 'analytics', label: 'Analytics', icon: BarChart3, visible: visibility.showAnalytics },
        { id: 'eisenhower', label: 'Eisenhower Matrix', icon: Grid, visible: visibility.showEisenhower },
        { id: 'review', label: 'Daily Review', icon: ClipboardList, visible: visibility.showReview },
      ]
    },
    {
      title: 'SYSTEM',
      items: [
        { id: 'settings', label: 'Settings', icon: Settings, visible: true },
        { id: 'backup', label: 'Backup & Restore', icon: Database, visible: true },
      ]
    }
  ];

  // Filter items by visibility
  const navGroups = rawNavGroups.map(group => ({
    ...group,
    items: group.items.filter(item => item.visible !== false)
  })).filter(group => group.items.length > 0);

  return (
    <aside 
      className={`fixed left-0 top-0 bottom-0 z-40 bg-[#0e121a] border-r border-[#1c2433] transition-all duration-300 flex flex-col justify-between overflow-y-auto ${
        isCollapsed ? 'w-16' : 'w-64'
      }`}
    >
      {/* Top Header / Logo Section */}
      <div>
        <div className="h-16 px-4 flex items-center justify-between border-b border-[#1c2433] sticky top-0 bg-[#0e121a] z-10">
          {!isCollapsed && (
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 via-indigo-600 to-cyan-600 flex items-center justify-center shadow-md shadow-violet-500/20 border border-violet-400/30 shrink-0">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-slate-100 tracking-tight leading-none font-sans">
                  LifeOS
                </span>
              </div>
            </div>
          )}
          {isCollapsed && (
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center mx-auto shadow-md">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
          )}

          <button
            onClick={() => setIsCollapsed((prev: boolean) => !prev)}
            className={`p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-[#151b26] border border-transparent hover:border-[#1c2433] transition-colors ${
              isCollapsed ? 'hidden sm:block' : ''
            }`}
            title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        {/* Quick Search Button */}
        {onOpenSpotlight && (
          <div className="p-3 pb-0">
            <button
              onClick={onOpenSpotlight}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl bg-[#151b26] border border-[#1c2433] hover:border-violet-500/50 text-slate-400 hover:text-slate-200 transition-all text-xs group ${
                isCollapsed ? 'justify-center px-0' : ''
              }`}
              title="Search (Cmd+K)"
            >
              <Search className="w-3.5 h-3.5 text-slate-400 group-hover:text-violet-400 shrink-0" />
              {!isCollapsed && (
                <>
                  <span className="flex-1 text-left truncate">Search...</span>
                  <kbd className="px-1.5 py-0.5 text-[10px] font-mono bg-[#07090e] border border-[#1c2433] rounded text-slate-400">⌘K</kbd>
                </>
              )}
            </button>
          </div>
        )}

        {/* Nav Feature Links */}
        <nav className="p-3 space-y-4">
          {navGroups.map((group, idx) => (
            <div key={idx} className="space-y-1">
              {group.title && !isCollapsed && (
                <div className="px-3 py-1 text-[10px] font-mono font-semibold text-slate-500 tracking-wider">
                  {group.title}
                </div>
              )}
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = activeFeature === item.id;

                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveFeature(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl font-medium text-xs transition-all relative group ${
                      isActive
                        ? 'bg-violet-600/15 text-violet-300 border border-violet-500/30 shadow-sm font-semibold'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-[#151b26] border border-transparent'
                    }`}
                    title={isCollapsed ? item.label : undefined}
                  >
                    <Icon className={`w-4 h-4 shrink-0 transition-colors ${
                      isActive ? 'text-violet-400' : 'text-slate-400 group-hover:text-slate-200'
                    }`} />

                    {!isCollapsed && (
                      <span className="flex-1 text-left truncate">
                        {item.label}
                      </span>
                    )}

                    {/* Badge rendering */}
                    {item.badge && !isCollapsed && (
                      <span className={`px-2 py-0.5 text-[10px] font-mono font-bold rounded-full border ${
                        item.id === 'habits' 
                          ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' 
                          : 'bg-violet-500/10 text-violet-300 border-violet-500/20'
                      }`}>
                        {item.badge}
                      </span>
                    )}

                    {/* Active Indicator Bar */}
                    {isActive && (
                      <div className="absolute left-0 top-2 bottom-2 w-1 bg-violet-500 rounded-r-full shadow-sm shadow-violet-500" />
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>
      </div>

      {/* Sidebar Footer / Mini Progress Ring */}
      <div className="p-3 border-t border-[#1c2433] bg-[#07090e]/50 sticky bottom-0">
        {!isCollapsed ? (
          <div className="bg-[#151b26] border border-[#1c2433] rounded-xl p-3">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="text-slate-400 font-mono text-[11px]">Roadmap Progress</span>
              <span className="text-violet-400 font-bold font-mono text-xs">{overallPercentage}%</span>
            </div>
            <div className="w-full bg-[#07090e] rounded-full h-1.5 overflow-hidden border border-[#1c2433]">
              <div 
                className="bg-gradient-to-r from-violet-500 via-indigo-500 to-cyan-400 h-1.5 rounded-full transition-all duration-500"
                style={{ width: `${overallPercentage}%` }}
              />
            </div>
          </div>
        ) : (
          <div className="flex justify-center py-1" title={`Roadmap Progress: ${overallPercentage}%`}>
            <div className="w-7 h-7 rounded-full border-2 border-violet-500/30 flex items-center justify-center font-mono text-[10px] font-bold text-violet-400">
              {overallPercentage}%
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};
