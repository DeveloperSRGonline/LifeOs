import React, { useState, useEffect, useRef } from 'react';
import { Search, Calendar, CheckSquare, Flame, BookOpen, FileText, X, CornerDownLeft, Hourglass } from 'lucide-react';
import { useSyllabus } from '../context/SyllabusContext';
import { NavFeature } from './Sidebar';

interface SpotlightSearchProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (feature: NavFeature) => void;
}

export const SpotlightSearch: React.FC<SpotlightSearchProps> = ({ isOpen, onClose, onNavigate }) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const { modules, taskNotes } = useSyllabus();

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setQuery('');
      setSelectedIndex(0);
    }
  }, [isOpen]);

  // Global key listener for Cmd+K / Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else onNavigate('today');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, onNavigate]);

  if (!isOpen) return null;

  interface SearchItem {
    id: string;
    title: string;
    category: 'Roadmap' | 'Notes' | 'Navigation';
    subtitle?: string;
    action: () => void;
    icon: React.ElementType;
  }

  const items: SearchItem[] = [];

  const navShortcuts: { title: string; feature: NavFeature; icon: React.ElementType }[] = [
    { title: 'Today Overview', feature: 'today', icon: Calendar },
    { title: 'Task Boards', feature: 'tasks', icon: CheckSquare },
    { title: 'Habit Tracker', feature: 'habits', icon: Flame },
    { title: 'Clock Hub & Pomodoro', feature: 'clock', icon: Calendar },
    { title: 'Countdowns & Target Events', feature: 'countdowns', icon: Hourglass },
    { title: 'Master Engineering Roadmap', feature: 'syllabus', icon: BookOpen },
    { title: 'Study Notes', feature: 'notes', icon: FileText },
  ];

  navShortcuts.forEach((nav) => {
    if (!query || nav.title.toLowerCase().includes(query.toLowerCase())) {
      items.push({
        id: `nav-${nav.feature}`,
        title: nav.title,
        category: 'Navigation',
        icon: nav.icon,
        action: () => {
          onNavigate(nav.feature);
          onClose();
        }
      });
    }
  });

  if (query.trim()) {
    const q = query.toLowerCase();
    modules.forEach((mod) => {
      mod.sections.forEach((sec) => {
        sec.topics.forEach((top) => {
          if (top.title.toLowerCase().includes(q) || top.description?.toLowerCase().includes(q)) {
            items.push({
              id: `topic-${top.id}`,
              title: top.title,
              category: 'Roadmap',
              subtitle: `${mod.title} • ${sec.title}`,
              icon: BookOpen,
              action: () => {
                onNavigate('syllabus');
                onClose();
              }
            });
          }
        });
      });
    });

    Object.entries(taskNotes).forEach(([taskId, note]) => {
      if (note && note.toLowerCase().includes(q)) {
        items.push({
          id: `note-${taskId}`,
          title: `Note: ${note.slice(0, 50)}...`,
          category: 'Notes',
          icon: FileText,
          action: () => {
            onNavigate('notes');
            onClose();
          }
        });
      }
    });
  }

  const handleKeyDownModal = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev < items.length - 1 ? prev + 1 : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev > 0 ? prev - 1 : items.length - 1));
    } else if (e.key === 'Enter' && items[selectedIndex]) {
      e.preventDefault();
      items[selectedIndex].action();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 bg-black/75 backdrop-blur-sm p-4 animate-in fade-in duration-150">
      <div 
        className="bg-[#0e121a] border border-[#1c2433] rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden flex flex-col max-h-[80vh]"
        onKeyDown={handleKeyDownModal}
      >
        <div className="p-4 border-b border-[#1c2433] flex items-center gap-3 bg-[#151b26]/50">
          <Search className="w-5 h-5 text-violet-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Type a command, task, habit, or roadmap topic..."
            className="flex-1 bg-transparent border-none text-slate-100 placeholder-slate-500 text-sm focus:outline-none focus:ring-0 font-sans"
          />
          {query && (
            <button onClick={() => setQuery('')} className="text-slate-500 hover:text-slate-300">
              <X className="w-4 h-4" />
            </button>
          )}
          <kbd className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-mono bg-[#07090e] border border-[#1c2433] rounded text-slate-400">
            ESC to close
          </kbd>
        </div>

        <div className="overflow-y-auto p-2 space-y-1 max-h-[60vh]">
          {items.length === 0 ? (
            <div className="p-8 text-center text-slate-500 text-xs">
              No matching tasks, notes, or features found for "<span className="text-slate-300">{query}</span>"
            </div>
          ) : (
            items.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = idx === selectedIndex;
              return (
                <div
                  key={item.id}
                  onClick={item.action}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl cursor-pointer transition-all ${
                    isSelected 
                      ? 'bg-violet-600/20 border border-violet-500/40 text-slate-100' 
                      : 'text-slate-300 hover:bg-[#151b26] border border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={`p-2 rounded-lg shrink-0 ${isSelected ? 'bg-violet-600/30 text-violet-300' : 'bg-[#151b26] text-slate-400'}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-semibold truncate font-sans">{item.title}</div>
                      {item.subtitle && (
                        <div className="text-[10px] text-slate-500 truncate font-mono mt-0.5">{item.subtitle}</div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#07090e] border border-[#1c2433] text-slate-400">
                      {item.category}
                    </span>
                    {isSelected && (
                      <CornerDownLeft className="w-3.5 h-3.5 text-violet-400" />
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="p-3 bg-[#07090e] border-t border-[#1c2433] flex items-center justify-between text-[11px] text-slate-500 font-mono">
          <div className="flex items-center gap-3">
            <span><kbd className="px-1 bg-[#151b26] rounded border border-[#1c2433]">↑↓</kbd> navigate</span>
            <span><kbd className="px-1 bg-[#151b26] rounded border border-[#1c2433]">↵</kbd> select</span>
          </div>
          <span>LifeOS Spotlight</span>
        </div>
      </div>
    </div>
  );
};
