import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Clock, CheckCircle2, Sparkles, Flag, Flame, Settings, Volume2, VolumeX, RefreshCw, Target, X } from 'lucide-react';
import { useClock } from '../context/ClockContext';
import { useTasks } from '../context/TasksContext';
import { ClockType } from '../types';

export const ClockHub: React.FC = () => {
  const {
    activeType,
    setActiveType,
    addSession,
    isTimerRunning,
    setIsTimerRunning,
    activeTargetTask,
    setTimerTarget,
    secondsLeft,
    resetTimer,
    customDurations,
    setCustomDurations,
    soundEnabled,
    setSoundEnabled,
    autoStartBreaks,
    setAutoStartBreaks,
    showRatingModal,
    setShowRatingModal,
  } = useClock();

  const { tasks } = useTasks();
  const activeOrIncompleteTasks = tasks.filter(t => t.status !== 'done');

  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [laps, setLaps] = useState<number[]>([]);
  const [rating, setRating] = useState(5);
  const [sessionNote, setSessionNote] = useState('');

  const seconds = secondsLeft[activeType] || 0;

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleReset = () => {
    resetTimer(activeType);
    setLaps([]);
  };

  const handleLap = () => {
    if (activeType === 'stopwatch') {
      setLaps((prev) => [seconds, ...prev]);
    }
  };

  const handleSaveSessionLog = () => {
    addSession({
      type: activeType,
      durationSeconds: (customDurations[activeType] || 0) * 60,
      satisfactionRating: rating,
      note: sessionNote,
      completed: true,
    });
    setShowRatingModal(false);
    setSessionNote('');
    resetTimer(activeType);
  };

  const tabs: { type: ClockType; label: string }[] = [
    { type: 'pomodoro', label: `Pomodoro (${customDurations.pomodoro}m)` },
    { type: 'focus', label: `Deep Focus (${customDurations.focus}m)` },
    { type: 'stopwatch', label: 'Stopwatch' },
    { type: 'timer', label: `Quick Timer (${customDurations.timer}m)` },
    { type: 'countdown', label: `Countdown (${customDurations.countdown}m)` },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header Tabs & Settings Button */}
      <div className="bg-[#0e121a] border border-[#1c2433] p-3 rounded-2xl shadow-xl flex items-center justify-between overflow-x-auto gap-2">
        <div className="flex items-center gap-2 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.type}
              onClick={() => setActiveType(tab.type)}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-semibold transition-all whitespace-nowrap ${
                activeType === tab.type
                  ? 'bg-violet-600 text-white shadow-lg shadow-violet-600/30'
                  : 'text-slate-400 hover:bg-[#151b26] hover:text-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <button
          onClick={() => setShowSettingsModal(true)}
          className="p-2 bg-[#151b26] hover:bg-violet-600/20 text-slate-400 hover:text-violet-300 rounded-xl border border-[#1c2433] transition-all shrink-0 ml-2"
          title="Clock & Timer Settings"
        >
          <Settings className="w-4 h-4" />
        </button>
      </div>

      {/* Target Task Selector & Active Banner */}
      <div className="bg-[#0e121a] border border-[#1c2433] rounded-2xl p-4 shadow-xl space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-200 font-mono">
            <Target className="w-4 h-4 text-violet-400" />
            <span>Target Focus Task Tracker</span>
          </div>
          {activeTargetTask && (
            <button
              onClick={() => setTimerTarget('', '')}
              className="text-[11px] font-mono text-rose-400 hover:text-rose-300 flex items-center gap-1"
            >
              <X className="w-3 h-3" />
              <span>Clear Target</span>
            </button>
          )}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
          <select
            value={activeTargetTask?.id || ''}
            onChange={(e) => {
              const selected = tasks.find(t => t.id === e.target.value);
              if (selected) {
                setTimerTarget(selected.id, selected.title);
              } else {
                setTimerTarget('', '');
              }
            }}
            className="flex-1 bg-[#151b26] border border-[#1c2433] focus:border-violet-500/50 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none font-mono"
          >
            <option value="">-- Select Task to Link to Timer --</option>
            {activeOrIncompleteTasks.map(t => (
              <option key={t.id} value={t.id}>
                [{t.priority}] {t.title} {t.dueDate ? `(Due: ${t.dueDate})` : ''}
              </option>
            ))}
          </select>

          {activeTargetTask && (
            <div className="px-3 py-2 rounded-xl bg-violet-600/20 border border-violet-500/30 text-xs font-mono text-violet-300 flex items-center gap-2 shrink-0">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-bold truncate max-w-[200px]">Linked: {activeTargetTask.title}</span>
            </div>
          )}
        </div>
      </div>

      {/* Main Timer Display Dial */}
      <div className="bg-[#0e121a] border border-[#1c2433] rounded-3xl p-10 shadow-2xl flex flex-col items-center justify-center space-y-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-violet-600/5 to-transparent pointer-events-none" />

        {/* Timer Digital Output */}
        <div className="text-6xl sm:text-8xl font-extrabold font-mono text-slate-100 tracking-tighter drop-shadow-lg">
          {formatTime(seconds)}
        </div>

        {/* Controls */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsTimerRunning(!isTimerRunning)}
            className={`px-8 py-4 rounded-2xl font-mono font-bold text-sm flex items-center gap-2 transition-all shadow-xl ${
              isTimerRunning
                ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-amber-500/20'
                : 'bg-violet-600 hover:bg-violet-500 text-white shadow-violet-600/30'
            }`}
          >
            {isTimerRunning ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
            <span>{isTimerRunning ? 'Pause' : 'Start Session'}</span>
          </button>

          {activeType === 'stopwatch' && isTimerRunning && (
            <button
              onClick={handleLap}
              className="p-4 bg-[#151b26] border border-[#1c2433] hover:border-violet-500/40 text-slate-300 rounded-2xl"
            >
              <Flag className="w-5 h-5" />
            </button>
          )}

          <button
            onClick={handleReset}
            className="p-4 bg-[#151b26] border border-[#1c2433] hover:border-rose-500/40 text-slate-400 hover:text-rose-400 rounded-2xl transition-colors"
            title="Reset Timer"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
        </div>

        {/* Stopwatch Laps Display */}
        {activeType === 'stopwatch' && laps.length > 0 && (
          <div className="w-full max-w-md bg-[#07090e] border border-[#1c2433] rounded-2xl p-4 space-y-2 max-h-48 overflow-y-auto">
            <div className="text-[10px] font-mono text-slate-500 border-b border-[#1c2433] pb-1">
              Lap History
            </div>
            {laps.map((lapSec, idx) => (
              <div key={idx} className="flex justify-between items-center text-xs font-mono text-slate-300">
                <span>Lap {laps.length - idx}</span>
                <span>{formatTime(lapSec)}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Clock Hub Settings Modal */}
      {showSettingsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
          <div className="bg-[#0e121a] border border-[#1c2433] rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-6">
            <div className="flex items-center justify-between border-b border-[#1c2433] pb-4">
              <div className="flex items-center gap-2 text-slate-100 font-bold text-base">
                <Settings className="w-5 h-5 text-violet-400" />
                <span>Timer & Clock Preferences</span>
              </div>
              <button
                onClick={() => setShowSettingsModal(false)}
                className="text-xs font-mono text-slate-400 hover:text-slate-200"
              >
                ✕
              </button>
            </div>

            {/* Custom Mode Durations */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold font-mono text-slate-400 uppercase tracking-wider">
                Custom Timer Durations (Minutes)
              </h4>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] text-slate-300 block mb-1">Pomodoro</label>
                  <input
                    type="number"
                    min={1}
                    max={120}
                    value={customDurations.pomodoro}
                    onChange={(e) => setCustomDurations(prev => ({ ...prev, pomodoro: Math.max(1, parseInt(e.target.value) || 1) }))}
                    className="w-full bg-[#151b26] border border-[#1c2433] rounded-xl px-3 py-2 text-xs font-mono text-slate-200 focus:outline-none focus:border-violet-500/50"
                  />
                </div>
                <div>
                  <label className="text-[11px] text-slate-300 block mb-1">Deep Focus</label>
                  <input
                    type="number"
                    min={1}
                    max={180}
                    value={customDurations.focus}
                    onChange={(e) => setCustomDurations(prev => ({ ...prev, focus: Math.max(1, parseInt(e.target.value) || 1) }))}
                    className="w-full bg-[#151b26] border border-[#1c2433] rounded-xl px-3 py-2 text-xs font-mono text-slate-200 focus:outline-none focus:border-violet-500/50"
                  />
                </div>
                <div>
                  <label className="text-[11px] text-slate-300 block mb-1">Quick Timer</label>
                  <input
                    type="number"
                    min={1}
                    max={60}
                    value={customDurations.timer}
                    onChange={(e) => setCustomDurations(prev => ({ ...prev, timer: Math.max(1, parseInt(e.target.value) || 1) }))}
                    className="w-full bg-[#151b26] border border-[#1c2433] rounded-xl px-3 py-2 text-xs font-mono text-slate-200 focus:outline-none focus:border-violet-500/50"
                  />
                </div>
                <div>
                  <label className="text-[11px] text-slate-300 block mb-1">Countdown</label>
                  <input
                    type="number"
                    min={1}
                    max={60}
                    value={customDurations.countdown}
                    onChange={(e) => setCustomDurations(prev => ({ ...prev, countdown: Math.max(1, parseInt(e.target.value) || 1) }))}
                    className="w-full bg-[#151b26] border border-[#1c2433] rounded-xl px-3 py-2 text-xs font-mono text-slate-200 focus:outline-none focus:border-violet-500/50"
                  />
                </div>
              </div>
            </div>

            {/* Sound & Notifications Toggles */}
            <div className="space-y-3 border-t border-[#1c2433] pt-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs text-slate-200 font-medium">
                  {soundEnabled ? <Volume2 className="w-4 h-4 text-violet-400" /> : <VolumeX className="w-4 h-4 text-slate-500" />}
                  <span>Completion Sound Ring</span>
                </div>
                <button
                  type="button"
                  onClick={() => setSoundEnabled(!soundEnabled)}
                  className={`w-10 h-6 flex items-center rounded-full p-1 transition-colors ${soundEnabled ? 'bg-violet-600' : 'bg-slate-700'}`}
                >
                  <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${soundEnabled ? 'translate-x-4' : 'translate-x-0'}`} />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs text-slate-200 font-medium">
                  <RefreshCw className="w-4 h-4 text-violet-400" />
                  <span>Auto-Start Next Session</span>
                </div>
                <button
                  type="button"
                  onClick={() => setAutoStartBreaks(!autoStartBreaks)}
                  className={`w-10 h-6 flex items-center rounded-full p-1 transition-colors ${autoStartBreaks ? 'bg-violet-600' : 'bg-slate-700'}`}
                >
                  <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${autoStartBreaks ? 'translate-x-4' : 'translate-x-0'}`} />
                </button>
              </div>
            </div>

            <button
              onClick={() => {
                setShowSettingsModal(false);
                resetTimer(activeType);
              }}
              className="w-full py-3 bg-violet-600 hover:bg-violet-500 text-white rounded-xl font-mono font-bold text-xs shadow-lg shadow-violet-600/30 transition-all"
            >
              Save Preferences
            </button>
          </div>
        </div>
      )}

      {/* Rating / Session Complete Modal */}
      {showRatingModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
          <div className="bg-[#0e121a] border border-violet-500/30 rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-5">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-violet-600/20 text-violet-400 border border-violet-500/30 flex items-center justify-center mx-auto">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-100 font-sans">
                Session Complete! 🎉
              </h3>
              <p className="text-xs text-slate-400">
                Great job staying focused. How was your session quality?
              </p>
            </div>

            {/* Satisfaction Rating 1-5 */}
            <div className="flex justify-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className={`w-10 h-10 rounded-xl font-mono font-bold text-sm transition-all ${
                    rating >= star
                      ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                      : 'bg-[#151b26] text-slate-500 border border-[#1c2433]'
                  }`}
                >
                  ★ {star}
                </button>
              ))}
            </div>

            {/* Optional Note */}
            <div>
              <textarea
                rows={3}
                value={sessionNote}
                onChange={(e) => setSessionNote(e.target.value)}
                placeholder="Optional session note (e.g., Completed API endpoints, read Ch 3)..."
                className="w-full bg-[#151b26] border border-[#1c2433] rounded-xl p-3 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-violet-500/40 font-mono resize-none"
              />
            </div>

            <button
              onClick={handleSaveSessionLog}
              className="w-full py-3 bg-violet-600 hover:bg-violet-500 text-white rounded-xl font-mono font-bold text-xs shadow-lg shadow-violet-600/30 transition-all"
            >
              Log Session & Continue
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

