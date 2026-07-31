import React, { useState, useRef, useEffect } from 'react';
import { Plus, Calendar as CalendarIcon, Flag, Tag, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { TaskPriority } from '../types';

interface TaskQuickInputProps {
  onAddTask: (task: {
    title: string;
    dueDate?: string;
    priority: TaskPriority;
    tags?: string[];
  }) => void;
  defaultDueDate?: string;
  placeholder?: string;
}

export const TaskQuickInput: React.FC<TaskQuickInputProps> = ({
  onAddTask,
  defaultDueDate = new Date().toISOString().split('T')[0],
  placeholder = "Add a new task... (e.g. Finish docs p1 #work)",
}) => {
  const [title, setTitle] = useState('');
  const [selectedDate, setSelectedDate] = useState<string>(defaultDueDate);
  const [selectedPriority, setSelectedPriority] = useState<TaskPriority>('P3');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState('');

  // Overlay Popovers toggles
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showPriorityPicker, setShowPriorityPicker] = useState(false);
  const [showTagPicker, setShowTagPicker] = useState(false);

  // Calendar state
  const [calendarViewDate, setCalendarViewDate] = useState(new Date());

  const containerRef = useRef<HTMLDivElement>(null);

  // Close overlays on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setShowDatePicker(false);
        setShowPriorityPicker(false);
        setShowTagPicker(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Title change handler with smart inline parsing (P1-P4 & #tags)
  const handleTitleChange = (val: string) => {
    setTitle(val);

    // Auto-detect Priority typing like p1/p2/p3/p4
    const pMatch = val.match(/\b(p[1-4]|P[1-4])\b/);
    if (pMatch) {
      setSelectedPriority(pMatch[1].toUpperCase() as TaskPriority);
    }

    // Auto-detect Hashtags
    const tMatches = val.match(/#[\w-]+/g);
    if (tMatches) {
      const extracted = tMatches.map(t => t.replace('#', ''));
      setSelectedTags(prev => Array.from(new Set([...prev, ...extracted])));
    }
  };

  const handleAddTag = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (tagInput.trim()) {
      const clean = tagInput.trim().replace('#', '');
      if (!selectedTags.includes(clean)) {
        setSelectedTags(prev => [...prev, clean]);
      }
      setTagInput('');
      setShowTagPicker(false);
    }
  };

  const removeTag = (tagToRemove: string) => {
    setSelectedTags(prev => prev.filter(t => t !== tagToRemove));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    // Clean inline priority/tags text from title if present
    let cleanTitle = title.trim();
    cleanTitle = cleanTitle.replace(/\b(p[1-4]|P[1-4])\b/gi, '').trim();
    cleanTitle = cleanTitle.replace(/#[\w-]+/g, '').trim();

    onAddTask({
      title: cleanTitle || title.trim(),
      dueDate: selectedDate || undefined,
      priority: selectedPriority,
      tags: selectedTags.length > 0 ? selectedTags : undefined,
    });

    setTitle('');
    setSelectedTags([]);
    setSelectedPriority('P3');
    setShowDatePicker(false);
    setShowPriorityPicker(false);
    setShowTagPicker(false);
  };

  // Mini Calendar generation
  const year = calendarViewDate.getFullYear();
  const month = calendarViewDate.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfWeek = new Date(year, month, 1).getDay();

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const handleSelectDate = (dateStr: string) => {
    setSelectedDate(dateStr);
    setShowDatePicker(false);
  };

  return (
    <div ref={containerRef} className="relative w-full">
      <form
        onSubmit={handleSubmit}
        className="bg-[#0e121a] border border-[#1c2433] focus-within:border-violet-500/50 rounded-2xl p-2.5 shadow-xl transition-all space-y-2"
      >
        {/* Main Input Field */}
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={title}
            onChange={(e) => handleTitleChange(e.target.value)}
            placeholder={placeholder}
            className="w-full bg-transparent px-3 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none font-sans"
          />

          <button
            type="submit"
            className="px-4 py-2.5 bg-violet-600 hover:bg-violet-500 text-white rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all shadow-lg shadow-violet-600/20 shrink-0 font-mono"
          >
            <Plus className="w-4 h-4" />
            <span>Add</span>
          </button>
        </div>

        {/* Feature Badges & Overlay Triggers */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#1c2433]/50 px-2 text-xs">
          <div className="flex items-center gap-2 flex-wrap">
            
            {/* Custom Date Overlay Trigger */}
            <button
              type="button"
              onClick={() => {
                setShowDatePicker(!showDatePicker);
                setShowPriorityPicker(false);
                setShowTagPicker(false);
              }}
              className={`px-2.5 py-1 rounded-lg border text-[11px] font-mono flex items-center gap-1.5 transition-all ${
                selectedDate
                  ? 'bg-violet-600/20 text-violet-300 border-violet-500/40'
                  : 'bg-[#151b26] text-slate-400 border-[#1c2433] hover:text-slate-200'
              }`}
            >
              <CalendarIcon className="w-3.5 h-3.5" />
              <span>{selectedDate || 'Set Date'}</span>
            </button>

            {/* Priority Overlay Trigger */}
            <button
              type="button"
              onClick={() => {
                setShowPriorityPicker(!showPriorityPicker);
                setShowDatePicker(false);
                setShowTagPicker(false);
              }}
              className={`px-2.5 py-1 rounded-lg border text-[11px] font-mono flex items-center gap-1.5 transition-all ${
                selectedPriority === 'P1' ? 'bg-rose-500/20 text-rose-300 border-rose-500/40' :
                selectedPriority === 'P2' ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' :
                selectedPriority === 'P3' ? 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40' :
                'bg-slate-500/20 text-slate-300 border-slate-500/40'
              }`}
            >
              <Flag className="w-3.5 h-3.5" />
              <span>{selectedPriority}</span>
            </button>

            {/* Tag Overlay Trigger */}
            <button
              type="button"
              onClick={() => {
                setShowTagPicker(!showTagPicker);
                setShowDatePicker(false);
                setShowPriorityPicker(false);
              }}
              className="px-2.5 py-1 rounded-lg bg-[#151b26] text-slate-400 hover:text-slate-200 border border-[#1c2433] text-[11px] font-mono flex items-center gap-1.5 transition-all"
            >
              <Tag className="w-3.5 h-3.5" />
              <span>Tags ({selectedTags.length})</span>
            </button>

            {/* Active Selected Tags Display */}
            {selectedTags.map(tag => (
              <span
                key={tag}
                className="inline-flex items-center gap-1 text-[10px] font-mono text-violet-300 bg-violet-500/20 px-2 py-0.5 rounded-lg border border-violet-500/30"
              >
                #{tag}
                <button type="button" onClick={() => removeTag(tag)} className="hover:text-rose-400">
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        </div>
      </form>

      {/* ---------------- OVERLAY 1: Mini Calendar Popup ---------------- */}
      {showDatePicker && (
        <div className="absolute left-0 top-full mt-2 z-50 bg-[#0e121a] border border-[#1c2433] rounded-2xl p-4 shadow-2xl w-72 space-y-3">
          <div className="flex items-center justify-between border-b border-[#1c2433] pb-2">
            <span className="text-xs font-bold font-mono text-slate-200">
              {monthNames[month]} {year}
            </span>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setCalendarViewDate(new Date(year, month - 1, 1))}
                  className="p-1 rounded bg-[#151b26] text-slate-400 hover:text-slate-200"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setCalendarViewDate(new Date(year, month + 1, 1))}
                  className="p-1 rounded bg-[#151b26] text-slate-400 hover:text-slate-200"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
              <button
                type="button"
                onClick={() => setShowDatePicker(false)}
                className="text-[10px] text-slate-500 hover:text-slate-300 font-mono ml-1"
              >
                ✕
              </button>
            </div>
          </div>

          {/* Quick Shortcuts */}
          <div className="grid grid-cols-3 gap-1 text-[10px] font-mono">
            <button
              type="button"
              onClick={() => handleSelectDate(new Date().toISOString().split('T')[0])}
              className="py-1 rounded bg-violet-600/20 text-violet-300 border border-violet-500/30 hover:bg-violet-600 hover:text-white"
            >
              Today
            </button>
            <button
              type="button"
              onClick={() => {
                const tmr = new Date();
                tmr.setDate(tmr.getDate() + 1);
                handleSelectDate(tmr.toISOString().split('T')[0]);
              }}
              className="py-1 rounded bg-[#151b26] text-slate-300 border border-[#1c2433] hover:text-violet-300"
            >
              Tomorrow
            </button>
            <button
              type="button"
              onClick={() => handleSelectDate('')}
              className="py-1 rounded bg-[#151b26] text-slate-400 border border-[#1c2433] hover:text-rose-400"
            >
              Clear
            </button>
          </div>

          {/* Days Grid */}
          <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-mono">
            {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(d => (
              <span key={d} className="text-slate-500 font-bold py-1">{d}</span>
            ))}

            {Array.from({ length: firstDayOfWeek }).map((_, i) => (
              <span key={`empty-${i}`} />
            ))}

            {Array.from({ length: daysInMonth }).map((_, i) => {
              const dayNum = i + 1;
              const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;
              const isSelected = selectedDate === dateStr;
              const isToday = new Date().toISOString().split('T')[0] === dateStr;

              return (
                <button
                  key={dayNum}
                  type="button"
                  onClick={() => handleSelectDate(dateStr)}
                  className={`py-1.5 rounded-lg transition-all ${
                    isSelected
                      ? 'bg-violet-600 text-white font-bold shadow-md shadow-violet-600/30'
                      : isToday
                      ? 'bg-violet-500/20 text-violet-300 border border-violet-500/40'
                      : 'hover:bg-[#151b26] text-slate-300'
                  }`}
                >
                  {dayNum}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ---------------- OVERLAY 2: Priority Selection Popup ---------------- */}
      {showPriorityPicker && (
        <div className="absolute left-24 top-full mt-2 z-50 bg-[#0e121a] border border-[#1c2433] rounded-2xl p-3 shadow-2xl w-48 space-y-2">
          <div className="flex items-center justify-between border-b border-[#1c2433] pb-1">
            <span className="text-[10px] font-bold font-mono text-slate-500 uppercase tracking-wider">
              Select Priority
            </span>
            <button
              type="button"
              onClick={() => setShowPriorityPicker(false)}
              className="text-[10px] text-slate-500 hover:text-slate-300 font-mono"
            >
              ✕
            </button>
          </div>
          {(['P1', 'P2', 'P3', 'P4'] as TaskPriority[]).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => {
                setSelectedPriority(p);
                setShowPriorityPicker(false);
              }}
              className={`w-full text-left px-3 py-2 rounded-xl text-xs font-mono font-bold flex items-center justify-between border transition-all ${
                selectedPriority === p
                  ? p === 'P1' ? 'bg-rose-500/20 text-rose-300 border-rose-500/40' :
                    p === 'P2' ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' :
                    p === 'P3' ? 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40' :
                    'bg-slate-500/20 text-slate-300 border-slate-500/40'
                  : 'bg-[#151b26] text-slate-400 border-transparent hover:text-slate-200'
              }`}
            >
              <span>{p}</span>
              <span className="text-[10px] text-slate-500">
                {p === 'P1' ? 'Urgent' : p === 'P2' ? 'High' : p === 'P3' ? 'Medium' : 'Low'}
              </span>
            </button>
          ))}
        </div>
      )}

      {/* ---------------- OVERLAY 3: Tags Add Popup ---------------- */}
      {showTagPicker && (
        <div className="absolute left-48 top-full mt-2 z-50 bg-[#0e121a] border border-[#1c2433] rounded-2xl p-3 shadow-2xl w-60 space-y-3">
          <div className="flex items-center justify-between border-b border-[#1c2433] pb-1">
            <span className="text-[10px] font-bold font-mono text-slate-500 uppercase tracking-wider">
              Add Hashtag
            </span>
            <button
              type="button"
              onClick={() => setShowTagPicker(false)}
              className="text-[10px] text-slate-500 hover:text-slate-300 font-mono"
            >
              ✕
            </button>
          </div>
          <form onSubmit={handleAddTag} className="flex gap-2">
            <input
              type="text"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              placeholder="e.g. work, dev"
              className="flex-1 bg-[#151b26] border border-[#1c2433] rounded-xl px-3 py-1.5 text-xs text-slate-200 focus:outline-none font-mono"
              autoFocus
            />
            <button
              type="submit"
              className="px-3 py-1.5 bg-violet-600 hover:bg-violet-500 text-white rounded-xl text-xs font-mono font-bold"
            >
              Add
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
