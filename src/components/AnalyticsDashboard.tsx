import React, { useMemo, useState } from 'react';
import { 
  BarChart, 
  Bar, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  CartesianGrid, 
  Legend 
} from 'recharts';
import { 
  BarChart3, 
  TrendingUp, 
  Calendar, 
  CheckCircle2, 
  Clock, 
  Award, 
  Sparkles, 
  Sliders,
  Target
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

  // Module Breakdown Data for BarChart
  const moduleBreakdownData = useMemo(() => {
    return modules.map(m => {
      const prog = getModuleProgress(m.id);
      return {
        moduleName: `Mod ${m.moduleNumber}`,
        fullName: m.title,
        completed: prog.completed,
        remaining: prog.total - prog.completed,
        total: prog.total,
        percentage: prog.percentage,
      };
    });
  }, [modules, getModuleProgress]);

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
    <div className="space-y-6 my-6">
      
      {/* Top Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Card 1: Total Completion */}
        <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-4 shadow-xl">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider font-mono">
              Overall Progress
            </span>
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-3xl font-extrabold font-mono text-emerald-400">
              {overallPercentage}%
            </span>
            <span className="text-xs text-slate-400 font-mono">
              {completedTasksCount} / {totalTasksCount} tasks
            </span>
          </div>
          <div className="w-full bg-[#0d1117] rounded-full h-1.5 mt-3 overflow-hidden border border-[#30363d]">
            <div 
              className="bg-emerald-500 h-1.5 rounded-full transition-all duration-500"
              style={{ width: `${overallPercentage}%` }}
            />
          </div>
        </div>

        {/* Card 2: Current Velocity */}
        <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-4 shadow-xl">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider font-mono">
              7-Day Velocity
            </span>
            <TrendingUp className="w-5 h-5 text-cyan-400" />
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-3xl font-extrabold font-mono text-cyan-400">
              {velocityStats.tasksPerDayLast7}
            </span>
            <span className="text-xs text-slate-400 font-mono">
              tasks / day
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-2 font-mono">
            30-day avg: {velocityStats.tasksPerDayLast30} tasks/day
          </p>
        </div>

        {/* Card 3: Active Streak */}
        <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-4 shadow-xl">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider font-mono">
              Current Streak
            </span>
            <Award className="w-5 h-5 text-amber-400" />
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-3xl font-extrabold font-mono text-amber-400">
              {streakStats.currentStreak}d
            </span>
            <span className="text-xs text-slate-400 font-mono">
              Best: {streakStats.longestStreak}d
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-2 font-mono">
            Total active study days: {streakStats.totalActiveDays}
          </p>
        </div>

        {/* Card 4: Estimated Date */}
        <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-4 shadow-xl">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider font-mono">
              Est. Graduation
            </span>
            <Calendar className="w-5 h-5 text-indigo-400" />
          </div>
          <div className="mt-3">
            <span className="text-xl font-bold font-mono text-indigo-300">
              {velocityStats.estimatedCompletionDate || 'N/A'}
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-2 font-mono">
            {velocityStats.remainingTasks} remaining topics
          </p>
        </div>

      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Chart 1: Daily Velocity Area Chart */}
        <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-5 shadow-xl flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-emerald-400" />
                14-Day Study Velocity Trend
              </h3>
              <p className="text-xs text-slate-400">Completed micro-tasks per day</p>
            </div>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              Daily Count
            </span>
          </div>

          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={velocityChartData}>
                <defs>
                  <linearGradient id="velocityGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#21262d" />
                <XAxis dataKey="displayDate" stroke="#8b949e" tick={{ fontSize: 11 }} />
                <YAxis stroke="#8b949e" tick={{ fontSize: 11 }} allowDecimals={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#161b22',
                    borderColor: '#30363d',
                    borderRadius: '12px',
                    color: '#f0f6fc',
                    fontSize: '12px',
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="count" 
                  stroke="#10b981" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#velocityGrad)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Module Breakdown Bar Chart */}
        <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-5 shadow-xl flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-cyan-400" />
                Module Task Distribution (Completed vs Remaining)
              </h3>
              <p className="text-xs text-slate-400">Cross-module engineering comparison</p>
            </div>
          </div>

          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={moduleBreakdownData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#21262d" />
                <XAxis dataKey="moduleName" stroke="#8b949e" tick={{ fontSize: 10 }} />
                <YAxis stroke="#8b949e" tick={{ fontSize: 11 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#161b22',
                    borderColor: '#30363d',
                    borderRadius: '12px',
                    color: '#f0f6fc',
                    fontSize: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '11px', color: '#8b949e' }} />
                <Bar dataKey="completed" name="Completed" stackId="a" fill="#10b981" />
                <Bar dataKey="remaining" name="Remaining" stackId="a" fill="#334155" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Graduation Calculator Widget */}
      <div className="bg-linear-to-r from-[#161b22] via-[#1c2128] to-[#161b22] border border-[#30363d] rounded-2xl p-5 shadow-xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Target className="w-5 h-5 text-emerald-400" />
              Interactive Completion Calculator
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Adjust your target pace to see how quickly you will complete all 14 engineering modules
            </p>
          </div>

          <div className="flex items-center gap-3 bg-[#0d1117] border border-[#30363d] rounded-xl px-4 py-2">
            <span className="text-xs font-mono text-slate-300">Daily Target:</span>
            <input
              type="number"
              min="1"
              max="50"
              value={dailyTarget}
              onChange={(e) => setDailyTarget(Math.max(1, parseInt(e.target.value) || 1))}
              className="w-16 bg-[#161b22] border border-[#30363d] focus:border-emerald-500 rounded-lg text-center text-sm font-mono font-bold text-emerald-400 py-1 outline-none"
            />
            <span className="text-xs font-mono text-slate-400">tasks/day</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4 pt-4 border-t border-[#21262d]">
          <div className="bg-[#0d1117]/80 rounded-xl p-3 border border-[#30363d]">
            <span className="text-[10px] font-mono text-slate-400 uppercase">Remaining Topics</span>
            <div className="text-xl font-bold font-mono text-slate-200 mt-1">
              {velocityStats.remainingTasks}
            </div>
          </div>

          <div className="bg-[#0d1117]/80 rounded-xl p-3 border border-[#30363d]">
            <span className="text-[10px] font-mono text-slate-400 uppercase">Est. Days Needed</span>
            <div className="text-xl font-bold font-mono text-cyan-400 mt-1">
              {calculatedDaysLeft} Days
            </div>
          </div>

          <div className="bg-[#0d1117]/80 rounded-xl p-3 border border-emerald-500/30">
            <span className="text-[10px] font-mono text-emerald-400 uppercase">Target Completion Date</span>
            <div className="text-xl font-bold font-mono text-emerald-300 mt-1">
              {targetCompletionDate}
            </div>
          </div>
        </div>
      </div>

      {/* Module Detailed Progress List */}
      <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-5 shadow-xl space-y-4">
        <h3 className="text-base font-bold text-white flex items-center gap-2 border-b border-[#21262d] pb-3">
          <Sparkles className="w-5 h-5 text-emerald-400" />
          14-Module Completion Breakdown
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-3">
          {modules.map((m) => {
            const prog = getModuleProgress(m.id);
            return (
              <div
                key={m.id}
                className="bg-[#0d1117] border border-[#30363d] rounded-xl p-3.5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono mb-1">
                    <span className="text-emerald-400 font-bold">Module {m.moduleNumber}</span>
                    <span className="text-slate-300 font-bold">{prog.percentage}%</span>
                  </div>
                  <h4 className="text-xs font-semibold text-slate-200 line-clamp-1 font-sans">
                    {m.title}
                  </h4>
                </div>

                <div className="mt-3">
                  <div className="w-full bg-[#161b22] rounded-full h-1.5 overflow-hidden border border-[#21262d]">
                    <div
                      className="bg-emerald-500 h-1.5 rounded-full"
                      style={{ width: `${prog.percentage}%` }}
                    />
                  </div>
                  <div className="flex justify-between items-center text-[10px] font-mono text-slate-400 mt-1">
                    <span>{prog.completed} / {prog.total} tasks</span>
                    <span>{prog.total - prog.completed} remaining</span>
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
