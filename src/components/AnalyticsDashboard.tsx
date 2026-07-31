import React, { useMemo, useState } from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { 
  TrendingUp, 
  CheckCircle2, 
  Award, 
  Calendar,
  Target,
  Zap
} from 'lucide-react';
import { useSyllabus } from '../context/SyllabusContext';

export const AnalyticsDashboard: React.FC = () => {
  const { 
    modules, 
    totalTasksCount, 
    completedTasksCount, 
    overallPercentage, 
    logs, 
    streakStats, 
    velocityStats,
    getModuleProgress
  } = useSyllabus();

  const [dailyTarget, setDailyTarget] = useState<number>(3);

  // Velocity data for last 14 days
  const velocityChartData = useMemo(() => {
    const today = new Date();
    const data: { date: string; displayDate: string; count: number }[] = [];

    const dateMap: Record<string, number> = {};
    logs.forEach(l => {
      if (l.action === 'completed') {
        dateMap[l.dateString] = (dateMap[l.dateString] || 0) + 1;
      }
    });

    for (let i = 13; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      const ds = `${year}-${month}-${day}`;
      const displayDate = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

      data.push({
        date: ds,
        displayDate,
        count: dateMap[ds] || 0,
      });
    }

    return data;
  }, [logs]);

  // Dynamic Graduation Calculator
  const calculatedDaysLeft = useMemo(() => {
    const remaining = Math.max(0, totalTasksCount - completedTasksCount);
    if (dailyTarget <= 0 || remaining === 0) return 0;
    return Math.ceil(remaining / dailyTarget);
  }, [totalTasksCount, completedTasksCount, dailyTarget]);

  const targetCompletionDate = useMemo(() => {
    if (calculatedDaysLeft === 0) return 'Completed!';
    const target = new Date();
    target.setDate(target.getDate() + calculatedDaysLeft);
    return target.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }, [calculatedDaysLeft]);

  return (
    <div className="space-y-6 my-6 max-w-6xl mx-auto px-2 sm:px-4">
      
      {/* Essential Key Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Metric 1: Overall Progress */}
        <div className="bg-[#0e121a]/80 backdrop-blur-sm border border-[#1c2433] hover:border-violet-500/30 rounded-2xl p-4 transition-all duration-300 hover:shadow-lg hover:shadow-violet-500/5 group">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-medium text-slate-400 font-mono">Progress</span>
            <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-3xl font-extrabold font-mono text-slate-100 group-hover:text-violet-400 transition-colors">
              {overallPercentage}%
            </span>
            <span className="text-xs text-slate-400 font-mono">
              {completedTasksCount} / {totalTasksCount}
            </span>
          </div>
          <div className="w-full bg-[#07090e] rounded-full h-1.5 mt-3 overflow-hidden border border-[#1c2433]">
            <div 
              className="bg-gradient-to-r from-violet-500 via-indigo-500 to-cyan-400 h-1.5 rounded-full transition-all duration-700 ease-out"
              style={{ width: `${overallPercentage}%` }}
            />
          </div>
        </div>

        {/* Metric 2: 7-Day Pace */}
        <div className="bg-[#0e121a]/80 backdrop-blur-sm border border-[#1c2433] hover:border-cyan-500/30 rounded-2xl p-4 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/5 group">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-medium text-slate-400 font-mono">Pace (7 Days)</span>
            <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-3xl font-extrabold font-mono text-slate-100 group-hover:text-cyan-400 transition-colors">
              {velocityStats.tasksPerDayLast7}
            </span>
            <span className="text-xs text-slate-400 font-mono">tasks / day</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-2 font-mono">
            30-day avg: {velocityStats.tasksPerDayLast30}
          </p>
        </div>

        {/* Metric 3: Active Streak */}
        <div className="bg-[#0e121a]/80 backdrop-blur-sm border border-[#1c2433] hover:border-amber-500/30 rounded-2xl p-4 transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/5 group">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-medium text-slate-400 font-mono">Current Streak</span>
            <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400">
              <Award className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-3xl font-extrabold font-mono text-slate-100 group-hover:text-amber-400 transition-colors">
              {streakStats.currentStreak}d
            </span>
            <span className="text-xs text-slate-400 font-mono">
              Best: {streakStats.longestStreak}d
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-2 font-mono">
            Active days: {streakStats.totalActiveDays}
          </p>
        </div>

        {/* Metric 4: Est. Graduation */}
        <div className="bg-[#0e121a]/80 backdrop-blur-sm border border-[#1c2433] hover:border-violet-500/30 rounded-2xl p-4 transition-all duration-300 hover:shadow-lg hover:shadow-violet-500/5 group">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-medium text-slate-400 font-mono">Est. Completion</span>
            <div className="p-2 rounded-xl bg-violet-500/10 border border-violet-500/20 text-violet-400">
              <Calendar className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <span className="text-xl font-bold font-mono text-slate-100 group-hover:text-violet-300 transition-colors">
              {velocityStats.estimatedCompletionDate || 'N/A'}
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-2 font-mono">
            {velocityStats.remainingTasks} remaining
          </p>
        </div>

      </div>

      {/* Main Velocity Area Chart */}
      <div className="bg-[#0e121a] border border-[#1c2433] rounded-2xl p-5 shadow-xl flex flex-col transition-all">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2 font-sans">
              <Zap className="w-4 h-4 text-violet-400 animate-pulse" />
              14-Day Activity Trend
            </h3>
            <p className="text-[11px] text-slate-400 font-mono mt-0.5">Completed micro-tasks per day</p>
          </div>
        </div>

        <div className="h-60 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={velocityChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="velocityGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.45}/>
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="displayDate" stroke="#475569" tick={{ fontSize: 10, fill: '#64748b' }} axisLine={false} tickLine={false} />
              <YAxis stroke="#475569" tick={{ fontSize: 10, fill: '#64748b' }} allowDecimals={false} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#090d16',
                  borderColor: '#1c2433',
                  borderRadius: '12px',
                  color: '#f1f5f9',
                  fontSize: '12px',
                  boxShadow: '0 10px 25px -5px rgba(0,0,0,0.5)',
                }}
              />
              <Area 
                type="monotone" 
                dataKey="count" 
                stroke="#8b5cf6" 
                strokeWidth={2.5}
                fillOpacity={1} 
                fill="url(#velocityGrad)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Sleek Completion Calculator */}
      <div className="bg-[#0e121a] border border-[#1c2433] rounded-2xl p-5 shadow-xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2 font-sans">
              <Target className="w-4 h-4 text-cyan-400" />
              Pace Target Calculator
            </h3>
            <p className="text-[11px] text-slate-400 font-mono mt-0.5">
              Set target daily output to calculate target completion date
            </p>
          </div>

          <div className="flex items-center gap-2 bg-[#07090e] border border-[#1c2433] rounded-xl px-3 py-1.5">
            <span className="text-xs font-mono text-slate-400">Target:</span>
            <input
              type="number"
              min="1"
              max="50"
              value={dailyTarget}
              onChange={(e) => setDailyTarget(Math.max(1, parseInt(e.target.value) || 1))}
              className="w-14 bg-[#0e121a] border border-[#1c2433] focus:border-violet-500 rounded-lg text-center text-xs font-mono font-bold text-violet-400 py-1 outline-none transition-colors"
            />
            <span className="text-xs font-mono text-slate-400">tasks/day</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4 pt-4 border-t border-[#1c2433]">
          <div className="bg-[#07090e]/80 rounded-xl p-3 border border-[#1c2433]">
            <span className="text-[10px] font-mono text-slate-400 uppercase">Remaining Tasks</span>
            <div className="text-lg font-bold font-mono text-slate-200 mt-0.5">
              {velocityStats.remainingTasks}
            </div>
          </div>

          <div className="bg-[#07090e]/80 rounded-xl p-3 border border-[#1c2433]">
            <span className="text-[10px] font-mono text-slate-400 uppercase">Days Needed</span>
            <div className="text-lg font-bold font-mono text-cyan-400 mt-0.5">
              {calculatedDaysLeft} Days
            </div>
          </div>

          <div className="bg-[#07090e]/80 rounded-xl p-3 border border-violet-500/30">
            <span className="text-[10px] font-mono text-violet-400 uppercase">Target Date</span>
            <div className="text-lg font-bold font-mono text-violet-300 mt-0.5">
              {targetCompletionDate}
            </div>
          </div>
        </div>
      </div>

      {/* Module Overview Progress Bars */}
      <div className="bg-[#0e121a] border border-[#1c2433] rounded-2xl p-5 shadow-xl space-y-4">
        <h3 className="text-sm font-bold text-slate-100 flex items-center justify-between border-b border-[#1c2433] pb-3 font-sans">
          <span>Module Progress Overview</span>
          <span className="text-xs font-mono text-slate-400 font-normal">{modules.length} Modules</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {modules.map((m) => {
            const prog = getModuleProgress(m.id);
            return (
              <div
                key={m.id}
                className="bg-[#07090e] border border-[#1c2433] hover:border-violet-500/20 rounded-xl p-3 flex flex-col justify-between transition-all"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono mb-1">
                    <span className="text-violet-400 font-bold">Module {m.moduleNumber}</span>
                    <span className="text-slate-300 font-bold">{prog.percentage}%</span>
                  </div>
                  <h4 className="text-xs font-medium text-slate-300 line-clamp-1">
                    {m.title}
                  </h4>
                </div>

                <div className="mt-2.5">
                  <div className="w-full bg-[#0e121a] rounded-full h-1.5 overflow-hidden border border-[#1c2433]">
                    <div
                      className="bg-gradient-to-r from-violet-500 to-indigo-500 h-1.5 rounded-full transition-all duration-500"
                      style={{ width: `${prog.percentage}%` }}
                    />
                  </div>
                  <div className="flex justify-between items-center text-[10px] font-mono text-slate-400 mt-1">
                    <span>{prog.completed}/{prog.total} completed</span>
                    <span>{prog.total - prog.completed} left</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
