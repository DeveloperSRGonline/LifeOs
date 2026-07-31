import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Clock, CheckCircle2, Sparkles, Flag, Flame } from 'lucide-react';
import { useClock } from '../context/ClockContext';
import { ClockType } from '../types';

export const ClockHub: React.FC = () => {
  const { activeType, setActiveType, addSession } = useClock();

  // Timer mode durations in seconds
  const modePresets: Record<ClockType, number> = {
    pomodoro: 25 * 60,
    focus: 50 * 60,
    timer: 15 * 60,
    countdown: 10 * 60,
    stopwatch: 0,
  };

  const [seconds, setSeconds] = useState(modePresets[activeType]);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState<number[]>([]);
  const [showRatingModal, setShowRatingModal] = useState(false);
  const [rating, setRating] = useState(5);
  const [sessionNote, setSessionNote] = useState('');

  useEffect(() => {
    setSeconds(modePresets[activeType]);
    setIsRunning(false);
    setLaps([]);
  }, [activeType]);

  useEffect(() => {
    let interval: any = null;
    if (isRunning) {
      interval = setInterval(() => {
        setSeconds((prev) => {
          if (activeType === 'stopwatch') {
            return prev + 1;
          }
          if (prev <= 1) {
            clearInterval(interval);
            setIsRunning(false);
            if (activeType === 'pomodoro' || activeType === 'focus') {
              setShowRatingModal(true);
            } else {
              addSession({
                type: activeType,
                durationSeconds: modePresets[activeType],
                completed: true,
              });
            }
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isRunning, activeType]);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleReset = () => {
    setIsRunning(false);
    setSeconds(modePresets[activeType]);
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
      durationSeconds: modePresets[activeType],
      satisfactionRating: rating,
      note: sessionNote,
      completed: true,
    });
    setShowRatingModal(false);
    setSessionNote('');
    setSeconds(modePresets[activeType]);
  };

  const tabs: { type: ClockType; label: string }[] = [
    { type: 'pomodoro', label: 'Pomodoro (25m)' },
    { type: 'focus', label: 'Deep Focus (50m)' },
    { type: 'stopwatch', label: 'Stopwatch' },
    { type: 'timer', label: 'Quick Timer (15m)' },
    { type: 'countdown', label: 'Countdown (10m)' },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header Tabs */}
      <div className="bg-[#0e121a] border border-[#1c2433] p-3 rounded-2xl shadow-xl flex items-center justify-between overflow-x-auto gap-2">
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
            onClick={() => setIsRunning(!isRunning)}
            className={`px-8 py-4 rounded-2xl font-mono font-bold text-sm flex items-center gap-2 transition-all shadow-xl ${
              isRunning
                ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-amber-500/20'
                : 'bg-violet-600 hover:bg-violet-500 text-white shadow-violet-600/30'
            }`}
          >
            {isRunning ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
            <span>{isRunning ? 'Pause' : 'Start Session'}</span>
          </button>

          {activeType === 'stopwatch' && isRunning && (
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
