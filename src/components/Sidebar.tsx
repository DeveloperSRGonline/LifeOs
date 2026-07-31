import React from 'react';
import { 
  Home, 
  BookOpen, 
  Search, 
  BarChart3, 
  Star, 
  FileText, 
  Flame, 
  Database,
  ChevronLeft,
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { useSyllabus } from '../context/SyllabusContext';

export type NavFeature = 'dashboard' | 'syllabus' | 'search' | 'analytics' | 'bookmarks' | 'notes' | 'streak' | 'backup';

interface SidebarProps {
  activeFeature: NavFeature;
  setActiveFeature: (feature: NavFeature) => void;
  isCollapsed: boolean;
  setIsCollapsed: (collapsed: boolean | ((prev: boolean) => boolean)) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeFeature,
  setActiveFeature,
  isCollapsed,
  setIsCollapsed,
}) => {
  const { overallPercentage, bookmarkedTaskIds, taskNotes, streakStats } = useSyllabus();

  const notesCount = Object.values(taskNotes).filter(n => n?.trim()).length;
  const bookmarksCount = bookmarkedTaskIds.size;

  const navItems = [
    { id: 'dashboard' as NavFeature, label: 'Overview', icon: Home },
    { id: 'syllabus' as NavFeature, label: 'Syllabus', icon: BookOpen },
    { id: 'search' as NavFeature, label: 'Search & Filter', icon: Search },
    { id: 'analytics' as NavFeature, label: 'Analytics', icon: BarChart3 },
    { id: 'bookmarks' as NavFeature, label: 'Bookmarks', icon: Star, badge: bookmarksCount > 0 ? bookmarksCount : null },
    { id: 'notes' as NavFeature, label: 'Study Notes', icon: FileText, badge: notesCount > 0 ? notesCount : null },
    { id: 'streak' as NavFeature, label: 'Streak & Heatmap', icon: Flame, badge: streakStats.currentStreak > 0 ? `${streakStats.currentStreak}d` : null },
    { id: 'backup' as NavFeature, label: 'Backup & Restore', icon: Database },
  ];

  return (
    <aside 
      className={`fixed left-0 top-0 bottom-0 z-40 bg-[#0e121a] border-r border-[#1c2433] transition-all duration-300 flex flex-col justify-between ${
        isCollapsed ? 'w-16' : 'w-64'
      }`}
    >
      {/* Top Header / Logo Section */}
      <div>
        <div className="h-16 px-4 flex items-center justify-between border-b border-[#1c2433]">
          {!isCollapsed && (
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 via-indigo-600 to-cyan-600 flex items-center justify-center shadow-md shadow-violet-500/20 border border-violet-400/30 shrink-0">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-slate-100 tracking-tight leading-none font-sans">
                  Syllabus OS
                </span>
                <span className="text-[10px] text-violet-400 font-mono font-medium mt-0.5">
                  Roadmap 2026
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

        {/* Nav Feature Links */}
        <nav className="p-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeFeature === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setActiveFeature(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-xs transition-all relative group ${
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
                    item.id === 'streak' 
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
        </nav>
      </div>

      {/* Sidebar Footer / Mini Progress Ring */}
      <div className="p-3 border-t border-[#1c2433] bg-[#07090e]/50">
        {!isCollapsed ? (
          <div className="bg-[#151b26] border border-[#1c2433] rounded-xl p-3">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="text-slate-400 font-mono text-[11px]">Overall Progress</span>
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
          <div className="flex justify-center py-1" title={`Overall Progress: ${overallPercentage}%`}>
            <div className="w-7 h-7 rounded-full border-2 border-violet-500/30 flex items-center justify-center font-mono text-[10px] font-bold text-violet-400">
              {overallPercentage}%
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};
