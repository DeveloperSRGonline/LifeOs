import React, { useMemo } from 'react';
import { Flame, Calendar, Award, CheckCircle, Plus } from 'lucide-react';
import { useSyllabus } from '../context/SyllabusContext';

interface ContributionHeatmapProps {
  onSelectDate: (dateString: string) => void;
}

export const ContributionHeatmap: React.FC<ContributionHeatmapProps> = ({ onSelectDate }) => {
  const { heatmapData, streakStats, completedTasksCount, totalTasksCount } = useSyllabus();

  // Group 365 days into 52/53 columns of 7 days each
  const gridWeeks = useMemo(() => {
    const weeks: typeof heatmapData[] = [];
    let currentWeek: typeof heatmapData = [];

    heatmapData.forEach((day, index) => {
      currentWeek.push(day);
      if (currentWeek.length === 7 || index === heatmapData.length - 1) {
        weeks.push(currentWeek);
        currentWeek = [];
      }
    });

    return weeks;
  }, [heatmapData]);

  // Extract month labels based on first day of each week column
  const monthLabels = useMemo(() => {
    const labels: { name: string; colIndex: number }[] = [];
    let lastMonth = '';

    gridWeeks.forEach((week, colIdx) => {
      if (week.length > 0) {
        const firstDayDate = new Date(week[0].date);
        const monthName = firstDayDate.toLocaleDateString('en-US', { month: 'short' });
        if (monthName !== lastMonth) {
          labels.push({ name: monthName, colIndex: colIdx });
          lastMonth = monthName;
        }
      }
    });

    return labels;
  }, [gridWeeks]);

  const getTileColorClass = (level: number) => {
    switch (level) {
      case 1:
        return 'bg-violet-950/60 border-violet-800/50 hover:border-violet-400';
      case 2:
        return 'bg-violet-800/80 border-violet-600 hover:border-violet-300';
      case 3:
        return 'bg-violet-600 border-violet-400 hover:border-white shadow-sm shadow-violet-500/30';
      case 4:
        return 'bg-violet-400 border-violet-200 hover:border-white shadow-md shadow-violet-400/50 animate-pulse';
      default:
        return 'bg-[#07090e] border-[#1c2433] hover:border-slate-500';
    }
  };

  return (
    <div className="bg-[#0e121a] border border-[#1c2433] rounded-2xl p-5 shadow-xl">
      
      {/* Top Header & Streak Metrics */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5 pb-4 border-b border-[#1c2433]">
        <div>
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-violet-400" />
            <h2 className="text-base font-bold text-slate-100 tracking-tight font-sans">
              365-Day Study Activity Heatmap
            </h2>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Click any tile to inspect date history or log retroactive progress
          </p>
        </div>

        {/* Quick Streak Stats Pills */}
        <div className="flex items-center gap-3 flex-wrap">
          <div className="bg-[#07090e] border border-[#1c2433] rounded-xl px-3 py-1.5 flex items-center gap-2">
            <Flame className="w-4 h-4 text-amber-400 fill-amber-400/20" />
            <div className="text-xs font-mono">
              <span className="text-slate-400">Current: </span>
              <span className="font-bold text-amber-400">{streakStats.currentStreak}d</span>
            </div>
          </div>

          <div className="bg-[#07090e] border border-[#1c2433] rounded-xl px-3 py-1.5 flex items-center gap-2">
            <Award className="w-4 h-4 text-violet-400" />
            <div className="text-xs font-mono">
              <span className="text-slate-400">Longest: </span>
              <span className="font-bold text-violet-400">{streakStats.longestStreak}d</span>
            </div>
          </div>

          <div className="bg-[#07090e] border border-[#1c2433] rounded-xl px-3 py-1.5 flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-cyan-400" />
            <div className="text-xs font-mono">
              <span className="text-slate-400">Active Days: </span>
              <span className="font-bold text-cyan-400">{streakStats.totalActiveDays}d</span>
            </div>
          </div>
        </div>
      </div>

      {/* Heatmap Grid Wrapper */}
      <div className="overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
        <div className="min-w-[720px] flex flex-col gap-1">
          
          {/* Months Header Row */}
          <div className="flex text-[10px] text-slate-400 font-mono mb-1 pl-8 relative h-4">
            {monthLabels.map((m, idx) => (
              <span
                key={idx}
                style={{ left: `${m.colIndex * 13 + 32}px` }}
                className="absolute"
              >
                {m.name}
              </span>
            ))}
          </div>

          {/* Grid Rows (Days on left, 52 columns of tiles) */}
          <div className="flex gap-1.5">
            
            {/* Days of week indicators */}
            <div className="flex flex-col justify-between text-[9px] font-mono text-slate-400 pr-1 py-0.5 select-none w-7">
              <span>Mon</span>
              <span>Wed</span>
              <span>Fri</span>
            </div>

            {/* Grid Columns */}
            <div className="flex gap-1 flex-1">
              {gridWeeks.map((week, wIdx) => (
                <div key={wIdx} className="flex flex-col gap-1">
                  {week.map((day) => {
                    const dateFormatted = new Date(day.date).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    });

                    return (
                      <button
                        key={day.date}
                        onClick={() => onSelectDate(day.date)}
                        title={`${dateFormatted}: ${day.count} task${day.count === 1 ? '' : 's'} completed`}
                        className={`w-3 h-3 rounded-[3px] border transition-all transform hover:scale-125 hover:z-10 cursor-pointer ${getTileColorClass(
                          day.level
                        )}`}
                      />
                    );
                  })}
                </div>
              ))}
            </div>

          </div>

        </div>
      </div>

      {/* Heatmap Footer & Legend */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mt-4 pt-3 border-t border-[#1c2433] text-xs text-slate-400">
        <div className="font-mono text-[11px] flex items-center gap-2">
          <span>{completedTasksCount} of {totalTasksCount} tasks completed</span>
          <span className="text-slate-400">•</span>
          <button 
            onClick={() => onSelectDate(new Date().toISOString().split('T')[0])}
            className="text-violet-400 hover:underline flex items-center gap-1"
          >
            <Plus className="w-3 h-3" />
            Log Today's Progress
          </button>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-2 text-[11px] font-mono select-none">
          <span>Less</span>
          <div className="flex gap-1">
            <div className="w-3 h-3 rounded-[3px] bg-[#07090e] border border-[#1c2433]" />
            <div className="w-3 h-3 rounded-[3px] bg-violet-950/60 border border-violet-800/50" />
            <div className="w-3 h-3 rounded-[3px] bg-violet-800/80 border border-violet-600" />
            <div className="w-3 h-3 rounded-[3px] bg-violet-600 border border-violet-400" />
            <div className="w-3 h-3 rounded-[3px] bg-violet-400 border border-violet-200" />
          </div>
          <span>More</span>
        </div>
      </div>

    </div>
  );
};
