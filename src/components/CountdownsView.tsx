import React, { useState, useEffect } from 'react';
import { 
  Hourglass, 
  Plus, 
  Trash2, 
  Pin, 
  CheckCircle2, 
  Clock, 
  Calendar, 
  Sparkles, 
  Flame, 
  AlertCircle, 
  Layers, 
  Tag, 
  X,
  Edit2,
  Share2,
  ChevronRight,
  Target
} from 'lucide-react';
import { useCountdown } from '../context/CountdownContext';
import { LifeCountdown, CountdownCategory } from '../types';

const CATEGORY_CONFIG: Record<CountdownCategory, { label: string; bg: string; text: string; border: string; emoji: string }> = {
  deadline: { label: 'Deadline', bg: 'bg-rose-500/10', text: 'text-rose-400', border: 'border-rose-500/20', emoji: '⏰' },
  exam: { label: 'Exam / Test', bg: 'bg-purple-500/10', text: 'text-purple-400', border: 'border-purple-500/20', emoji: '🎓' },
  launch: { label: 'Launch', bg: 'bg-cyan-500/10', text: 'text-cyan-400', border: 'border-cyan-500/20', emoji: '🚀' },
  goal: { label: 'Goal Target', bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/20', emoji: '🎯' },
  event: { label: 'Event / Meet', bg: 'bg-blue-500/10', text: 'text-blue-400', border: 'border-blue-500/20', emoji: '📅' },
  personal: { label: 'Personal', bg: 'bg-pink-500/10', text: 'text-pink-400', border: 'border-pink-500/20', emoji: '✨' },
  milestone: { label: 'Milestone', bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/20', emoji: '⚡' },
};

const COLOR_PRESETS = [
  '#8b5cf6', // Violet
  '#06b6d4', // Cyan
  '#10b981', // Emerald
  '#f59e0b', // Amber
  '#f43f5e', // Rose
  '#ec4899', // Pink
  '#3b82f6', // Blue
];

interface TimeRemaining {
  totalSecs: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
  progressPercent: number;
}

export const calculateTimeRemaining = (targetDateStr: string, startDateStr?: string): TimeRemaining => {
  const target = new Date(targetDateStr).getTime();
  const now = Date.now();
  const diff = target - now;

  const isPast = diff <= 0;
  const absDiff = Math.abs(diff);

  const totalSecs = Math.floor(absDiff / 1000);
  const days = Math.floor(totalSecs / 86400);
  const hours = Math.floor((totalSecs % 86400) / 3600);
  const minutes = Math.floor((totalSecs % 3600) / 60);
  const seconds = totalSecs % 60;

  // Calculate progress %
  let progressPercent = 0;
  if (startDateStr) {
    const start = new Date(startDateStr).getTime();
    if (target > start) {
      const totalSpan = target - start;
      const elapsed = now - start;
      progressPercent = Math.min(100, Math.max(0, Math.round((elapsed / totalSpan) * 100)));
    }
  }

  return { totalSecs, days, hours, minutes, seconds, isPast, progressPercent };
};

export const CountdownsView: React.FC = () => {
  const { countdowns, addCountdown, updateCountdown, deleteCountdown, togglePin, toggleComplete } = useCountdown();

  const [currentTime, setCurrentTime] = useState(Date.now());
  const [activeFilter, setActiveFilter] = useState<'all' | 'active' | 'pinned' | 'completed'>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingCountdown, setEditingCountdown] = useState<LifeCountdown | null>(null);

  // Form State
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [targetDate, setTargetDate] = useState('');
  const [category, setCategory] = useState<CountdownCategory>('deadline');
  const [color, setColor] = useState('#8b5cf6');
  const [emoji, setEmoji] = useState('⏰');
  const [isPinned, setIsPinned] = useState(false);

  // Update clock every second
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleOpenAdd = () => {
    setEditingCountdown(null);
    setTitle('');
    setDescription('');
    // Default target date: tomorrow at 18:00
    const defaultDate = new Date();
    defaultDate.setDate(defaultDate.getDate() + 7);
    defaultDate.setHours(18, 0, 0, 0);
    
    // Format YYYY-MM-DDTHH:mm
    const tzOffset = defaultDate.getTimezoneOffset() * 60000;
    const localISOTime = new Date(defaultDate.getTime() - tzOffset).toISOString().slice(0, 16);
    setTargetDate(localISOTime);

    setCategory('deadline');
    setColor('#8b5cf6');
    setEmoji('⏰');
    setIsPinned(false);
    setShowAddModal(true);
  };

  const handleOpenEdit = (cd: LifeCountdown) => {
    setEditingCountdown(cd);
    setTitle(cd.title);
    setDescription(cd.description || '');

    const d = new Date(cd.targetDate);
    const tzOffset = d.getTimezoneOffset() * 60000;
    const localISOTime = new Date(d.getTime() - tzOffset).toISOString().slice(0, 16);
    setTargetDate(localISOTime);

    setCategory(cd.category);
    setColor(cd.color || '#8b5cf6');
    setEmoji(cd.emoji || CATEGORY_CONFIG[cd.category]?.emoji || '⏰');
    setIsPinned(cd.isPinned || false);
    setShowAddModal(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !targetDate) return;

    const isoTargetDate = new Date(targetDate).toISOString();

    if (editingCountdown) {
      updateCountdown(editingCountdown.id, {
        title: title.trim(),
        description: description.trim() || undefined,
        targetDate: isoTargetDate,
        category,
        color,
        emoji,
        isPinned,
      });
    } else {
      addCountdown({
        title: title.trim(),
        description: description.trim() || undefined,
        targetDate: isoTargetDate,
        startDate: new Date().toISOString(),
        category,
        color,
        emoji,
        isPinned,
        isCompleted: false,
      });
    }

    setShowAddModal(false);
  };

  // Quick Preset Handlers
  const applyPreset = (daysToAdd: number, hours: number = 0) => {
    const d = new Date();
    d.setDate(d.getDate() + daysToAdd);
    if (hours > 0) d.setHours(hours, 0, 0, 0);
    const tzOffset = d.getTimezoneOffset() * 60000;
    setTargetDate(new Date(d.getTime() - tzOffset).toISOString().slice(0, 16));
  };

  // Filtered Countdowns
  const filteredCountdowns = countdowns.filter(cd => {
    const time = calculateTimeRemaining(cd.targetDate, cd.startDate);
    
    if (activeFilter === 'active' && (time.isPast || cd.isCompleted)) return false;
    if (activeFilter === 'pinned' && !cd.isPinned) return false;
    if (activeFilter === 'completed' && (!cd.isCompleted && !time.isPast)) return false;
    if (selectedCategory !== 'all' && cd.category !== selectedCategory) return false;

    return true;
  }).sort((a, b) => {
    // Pinned first, then closest upcoming date
    if (a.isPinned && !b.isPinned) return -1;
    if (!a.isPinned && b.isPinned) return 1;
    return new Date(a.targetDate).getTime() - new Date(b.targetDate).getTime();
  });

  // Highlight Hero Countdown (nearest active uncompleted countdown)
  const heroCountdown = countdowns
    .filter(cd => !cd.isCompleted && !calculateTimeRemaining(cd.targetDate).isPast)
    .sort((a, b) => new Date(a.targetDate).getTime() - new Date(b.targetDate).getTime())[0];

  const heroTime = heroCountdown ? calculateTimeRemaining(heroCountdown.targetDate, heroCountdown.startDate) : null;

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      
      {/* Top Header Banner */}
      <div className="bg-[#0e121a] border border-[#1c2433] p-6 rounded-2xl shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-violet-600/10 to-transparent pointer-events-none" />
        
        <div className="space-y-1 z-10">
          <div className="flex items-center gap-2 text-violet-400 font-mono text-xs font-semibold">
            <Hourglass className="w-4 h-4 animate-spin" style={{ animationDuration: '6s' }} />
            <span>Target Event & Milestone Tracker</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-100 font-sans tracking-tight">
            Countdowns & Milestones
          </h1>
          <p className="text-xs text-slate-400">
            Keep track of critical deadlines, exams, product launches, hackathons, and life events with real-time tickers.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-4 py-2.5 bg-violet-600 hover:bg-violet-500 text-white rounded-xl text-xs font-mono font-bold transition-all shadow-lg shadow-violet-600/30 flex items-center gap-2 z-10 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>New Countdown</span>
        </button>
      </div>

      {/* Featured / Hero Live Countdown Dial */}
      {heroCountdown && heroTime && (
        <div className="bg-gradient-to-br from-[#121826] via-[#0e121a] to-[#07090e] border border-violet-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#1c2433] pb-4">
            <div className="flex items-center gap-3">
              <span className="text-3xl p-2.5 rounded-2xl bg-violet-500/10 border border-violet-500/20">
                {heroCountdown.emoji || '🎯'}
              </span>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-violet-400 bg-violet-500/10 px-2 py-0.5 rounded-full border border-violet-500/20">
                    Next Major Event
                  </span>
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${CATEGORY_CONFIG[heroCountdown.category].bg} ${CATEGORY_CONFIG[heroCountdown.category].text} ${CATEGORY_CONFIG[heroCountdown.category].border}`}>
                    {CATEGORY_CONFIG[heroCountdown.category].label}
                  </span>
                </div>
                <h2 className="text-lg sm:text-xl font-bold text-slate-100 mt-1 font-sans">
                  {heroCountdown.title}
                </h2>
              </div>
            </div>

            <div className="text-right text-xs font-mono text-slate-400">
              <div className="flex items-center gap-1.5 sm:justify-end">
                <Calendar className="w-3.5 h-3.5 text-violet-400" />
                <span>Target: {new Date(heroCountdown.targetDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
              </div>
              {heroCountdown.description && (
                <p className="text-[11px] text-slate-500 mt-0.5 truncate max-w-sm">
                  {heroCountdown.description}
                </p>
              )}
            </div>
          </div>

          {/* Hero Big Time Blocks */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            {[
              { label: 'DAYS', value: heroTime.days },
              { label: 'HOURS', value: heroTime.hours },
              { label: 'MINUTES', value: heroTime.minutes },
              { label: 'SECONDS', value: heroTime.seconds },
            ].map((block, idx) => (
              <div 
                key={idx}
                className="bg-[#07090e]/80 border border-[#1c2433] rounded-2xl p-4 sm:p-5 text-center space-y-1 shadow-inner relative overflow-hidden group"
              >
                <div className="text-3xl sm:text-5xl font-black font-mono text-slate-100 tracking-tight drop-shadow-md">
                  {String(block.value).padStart(2, '0')}
                </div>
                <div className="text-[10px] sm:text-xs font-mono font-bold text-violet-400/80 tracking-widest">
                  {block.label}
                </div>
              </div>
            ))}
          </div>

          {/* Overall Elapsed Progress Bar */}
          {heroTime.progressPercent > 0 && (
            <div className="space-y-1.5 pt-2">
              <div className="flex justify-between text-[11px] font-mono text-slate-400">
                <span>Journey Timeline Progress</span>
                <span className="text-violet-300 font-bold">{heroTime.progressPercent}% Completed</span>
              </div>
              <div className="w-full bg-[#07090e] rounded-full h-2 overflow-hidden border border-[#1c2433]">
                <div 
                  className="bg-gradient-to-r from-violet-500 via-indigo-500 to-cyan-400 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${heroTime.progressPercent}%` }}
                />
              </div>
            </div>
          )}
        </div>
      )}

      {/* Filter & Category Controls Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-[#0e121a] border border-[#1c2433] p-3 rounded-2xl shadow-lg">
        
        {/* Status Filters */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {[
            { id: 'all', label: `All (${countdowns.length})` },
            { id: 'active', label: 'Active' },
            { id: 'pinned', label: '⭐ Pinned' },
            { id: 'completed', label: 'Passed / Completed' },
          ].map(f => (
            <button
              key={f.id}
              onClick={() => setActiveFilter(f.id as any)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-semibold transition-all whitespace-nowrap ${
                activeFilter === f.id
                  ? 'bg-violet-600 text-white shadow-md shadow-violet-600/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-[#151b26]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Category Dropdown */}
        <div className="flex items-center gap-2">
          <Tag className="w-3.5 h-3.5 text-slate-400" />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="bg-[#151b26] border border-[#1c2433] focus:border-violet-500/50 rounded-xl px-3 py-1.5 text-xs text-slate-200 focus:outline-none font-mono"
          >
            <option value="all">All Categories</option>
            {Object.entries(CATEGORY_CONFIG).map(([key, cfg]) => (
              <option key={key} value={key}>
                {cfg.emoji} {cfg.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Countdowns Grid Cards */}
      {filteredCountdowns.length === 0 ? (
        <div className="bg-[#0e121a] border border-dashed border-[#1c2433] rounded-3xl p-12 text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-violet-600/10 border border-violet-500/20 text-violet-400 flex items-center justify-center mx-auto">
            <Hourglass className="w-6 h-6" />
          </div>
          <h3 className="text-sm font-bold text-slate-200 font-sans">No Countdowns Found</h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            {countdowns.length === 0 
              ? 'You have not set any target events or milestones yet. Click New Countdown to get started.' 
              : 'No countdowns match the selected filter.'}
          </p>
          <button
            onClick={handleOpenAdd}
            className="px-4 py-2 bg-violet-600 hover:bg-violet-500 text-white rounded-xl text-xs font-mono font-bold transition-all inline-flex items-center gap-1.5"
          >
            <Plus className="w-3.5 h-3.5" />
            Create Event Countdown
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCountdowns.map((cd) => {
            const time = calculateTimeRemaining(cd.targetDate, cd.startDate);
            const catCfg = CATEGORY_CONFIG[cd.category] || CATEGORY_CONFIG.deadline;
            const isFinished = time.isPast || cd.isCompleted;

            return (
              <div
                key={cd.id}
                className={`bg-[#0e121a] border rounded-2xl p-5 shadow-xl transition-all relative flex flex-col justify-between space-y-4 hover:border-violet-500/40 group ${
                  cd.isPinned ? 'border-violet-500/30' : 'border-[#1c2433]'
                } ${isFinished ? 'opacity-75' : ''}`}
              >
                {/* Header info */}
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="text-2xl p-1.5 rounded-xl bg-[#151b26] border border-[#1c2433]">
                        {cd.emoji || catCfg.emoji}
                      </span>
                      <div>
                        <span className={`text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full border ${catCfg.bg} ${catCfg.text} ${catCfg.border}`}>
                          {catCfg.label}
                        </span>
                        <h3 className={`text-sm font-bold mt-1 text-slate-100 font-sans ${isFinished ? 'line-through text-slate-400' : ''}`}>
                          {cd.title}
                        </h3>
                      </div>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => togglePin(cd.id)}
                        className={`p-1.5 rounded-lg border transition-all ${
                          cd.isPinned 
                            ? 'bg-amber-500/20 text-amber-400 border-amber-500/30' 
                            : 'text-slate-500 hover:text-slate-300 border-transparent hover:bg-[#151b26]'
                        }`}
                        title={cd.isPinned ? 'Unpin from Today' : 'Pin to Today View'}
                      >
                        <Pin className="w-3.5 h-3.5 fill-current" />
                      </button>

                      <button
                        onClick={() => handleOpenEdit(cd)}
                        className="p-1.5 text-slate-500 hover:text-violet-400 rounded-lg hover:bg-[#151b26] transition-all"
                        title="Edit Countdown"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={() => deleteCountdown(cd.id)}
                        className="p-1.5 text-slate-500 hover:text-rose-400 rounded-lg hover:bg-[#151b26] transition-all"
                        title="Delete Countdown"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {cd.description && (
                    <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                      {cd.description}
                    </p>
                  )}
                </div>

                {/* Live Digital Counter */}
                <div className="bg-[#07090e] border border-[#1c2433] rounded-xl p-3.5">
                  {!time.isPast ? (
                    <div className="grid grid-cols-4 gap-1 text-center">
                      <div>
                        <div className="text-lg font-bold font-mono text-slate-100 leading-none">
                          {time.days}
                        </div>
                        <div className="text-[9px] font-mono text-slate-500 mt-1">DAYS</div>
                      </div>
                      <div>
                        <div className="text-lg font-bold font-mono text-slate-100 leading-none">
                          {String(time.hours).padStart(2, '0')}
                        </div>
                        <div className="text-[9px] font-mono text-slate-500 mt-1">HOURS</div>
                      </div>
                      <div>
                        <div className="text-lg font-bold font-mono text-slate-100 leading-none">
                          {String(time.minutes).padStart(2, '0')}
                        </div>
                        <div className="text-[9px] font-mono text-slate-500 mt-1">MINS</div>
                      </div>
                      <div>
                        <div className="text-lg font-bold font-mono text-violet-400 leading-none">
                          {String(time.seconds).padStart(2, '0')}
                        </div>
                        <div className="text-[9px] font-mono text-slate-500 mt-1">SECS</div>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-1">
                      <div className="text-xs font-mono font-bold text-amber-400 flex items-center justify-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        <span>Event Passed</span>
                      </div>
                      <div className="text-[10px] font-mono text-slate-500 mt-0.5">
                        {time.days}d {time.hours}h {time.minutes}m elapsed ago
                      </div>
                    </div>
                  )}
                </div>

                {/* Footer status / target date */}
                <div className="flex items-center justify-between pt-1 border-t border-[#1c2433]/60 text-[11px] font-mono text-slate-400">
                  <div className="flex items-center gap-1.5 truncate">
                    <Clock className="w-3.5 h-3.5 text-violet-400 shrink-0" />
                    <span className="truncate">
                      {new Date(cd.targetDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                  </div>

                  <button
                    onClick={() => toggleComplete(cd.id)}
                    className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold transition-all ${
                      cd.isCompleted
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                        : 'bg-[#151b26] text-slate-400 hover:text-emerald-400 border border-[#1c2433]'
                    }`}
                  >
                    {cd.isCompleted ? '✓ Completed' : 'Mark Done'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add / Edit Countdown Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-in fade-in duration-150">
          <div className="bg-[#0e121a] border border-[#1c2433] rounded-2xl p-6 max-w-lg w-full shadow-2xl space-y-5">
            
            <div className="flex items-center justify-between border-b border-[#1c2433] pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-violet-600/20 border border-violet-500/30 flex items-center justify-center text-violet-400">
                  <Hourglass className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-100 font-sans">
                    {editingCountdown ? 'Edit Event Countdown' : 'Create New Target Countdown'}
                  </h3>
                  <p className="text-[11px] font-mono text-slate-400">
                    Set event details, target date & live tracking style
                  </p>
                </div>
              </div>

              <button
                onClick={() => setShowAddModal(false)}
                className="p-1.5 text-slate-400 hover:text-white rounded-lg bg-[#07090e] border border-[#1c2433]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 font-sans">
              {/* Event Title */}
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1 font-mono">
                  Event / Milestone Title *
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={emoji}
                    onChange={(e) => setEmoji(e.target.value)}
                    className="w-12 text-center bg-[#151b26] border border-[#1c2433] focus:border-violet-500/50 rounded-xl py-2 text-base text-slate-100 focus:outline-none"
                    title="Emoji Icon"
                  />
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. AI System Final Exam, Product Launch..."
                    className="flex-1 bg-[#151b26] border border-[#1c2433] focus:border-violet-500/50 rounded-xl px-3 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none font-mono"
                  />
                </div>
              </div>

              {/* Target Date & Time */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-bold text-slate-300 font-mono">
                    Target Date & Time *
                  </label>
                  {/* Quick Presets */}
                  <div className="flex items-center gap-1 font-mono text-[10px]">
                    <button
                      type="button"
                      onClick={() => applyPreset(1, 18)}
                      className="px-1.5 py-0.5 bg-[#151b26] text-slate-400 hover:text-violet-300 rounded border border-[#1c2433]"
                    >
                      +1d
                    </button>
                    <button
                      type="button"
                      onClick={() => applyPreset(3, 18)}
                      className="px-1.5 py-0.5 bg-[#151b26] text-slate-400 hover:text-violet-300 rounded border border-[#1c2433]"
                    >
                      +3d
                    </button>
                    <button
                      type="button"
                      onClick={() => applyPreset(7, 18)}
                      className="px-1.5 py-0.5 bg-[#151b26] text-slate-400 hover:text-violet-300 rounded border border-[#1c2433]"
                    >
                      +1w
                    </button>
                    <button
                      type="button"
                      onClick={() => applyPreset(30, 18)}
                      className="px-1.5 py-0.5 bg-[#151b26] text-slate-400 hover:text-violet-300 rounded border border-[#1c2433]"
                    >
                      +1m
                    </button>
                  </div>
                </div>
                <input
                  type="datetime-local"
                  required
                  value={targetDate}
                  onChange={(e) => setTargetDate(e.target.value)}
                  className="w-full bg-[#151b26] border border-[#1c2433] focus:border-violet-500/50 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none font-mono"
                />
              </div>

              {/* Description */}
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1 font-mono">
                  Event Description (Optional)
                </label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Key deliverables, venue, prep tasks, or objectives..."
                  className="w-full bg-[#151b26] border border-[#1c2433] focus:border-violet-500/50 rounded-xl p-3 text-xs text-slate-200 placeholder-slate-500 focus:outline-none resize-none font-mono"
                />
              </div>

              {/* Category & Pin Option */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1 font-mono">
                    Category Tag
                  </label>
                  <select
                    value={category}
                    onChange={(e) => {
                      const newCat = e.target.value as CountdownCategory;
                      setCategory(newCat);
                      setEmoji(CATEGORY_CONFIG[newCat]?.emoji || '⏰');
                    }}
                    className="w-full bg-[#151b26] border border-[#1c2433] focus:border-violet-500/50 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none font-mono"
                  >
                    {Object.entries(CATEGORY_CONFIG).map(([key, cfg]) => (
                      <option key={key} value={key}>
                        {cfg.emoji} {cfg.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col justify-end">
                  <label className="bg-[#151b26] border border-[#1c2433] p-2.5 rounded-xl flex items-center justify-between cursor-pointer hover:border-violet-500/30">
                    <span className="text-xs font-medium text-slate-300 font-mono flex items-center gap-1.5">
                      <Pin className="w-3.5 h-3.5 text-amber-400 fill-current" />
                      Pin to Today
                    </span>
                    <input
                      type="checkbox"
                      checked={isPinned}
                      onChange={(e) => setIsPinned(e.target.checked)}
                      className="rounded bg-[#07090e] border-[#1c2433] text-violet-600 focus:ring-0"
                    />
                  </label>
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="flex justify-end gap-2 pt-2 border-t border-[#1c2433] font-mono">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-300 hover:text-white bg-[#151b26] rounded-xl transition-colors border border-[#1c2433]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-bold text-white bg-violet-600 hover:bg-violet-500 rounded-xl transition-colors shadow-lg shadow-violet-600/30 flex items-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  {editingCountdown ? 'Save Changes' : 'Create Countdown'}
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
};
