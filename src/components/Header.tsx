import React, { useState } from 'react';
import { 
  Flame, 
  Download, 
  Upload, 
  RotateCcw, 
  BarChart3, 
  CheckCircle2, 
  Sparkles,
  Calendar,
  Layers,
  Award
} from 'lucide-react';
import { useSyllabus } from '../context/SyllabusContext';
import { ExportImportModal } from './ExportImportModal';

interface HeaderProps {
  activeTab: 'syllabus' | 'analytics';
  setActiveTab: (tab: 'syllabus' | 'analytics') => void;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab }) => {
  const { 
    totalTasksCount, 
    completedTasksCount, 
    overallPercentage, 
    streakStats, 
    velocityStats,
    resetAllProgress 
  } = useSyllabus();

  const [isExportImportOpen, setIsExportImportOpen] = useState(false);
  const [showConfirmReset, setShowConfirmReset] = useState(false);

  return (
    <>
      <header className="bg-[#161b22] border-b border-[#30363d] sticky top-0 z-30 shadow-xl backdrop-blur-md bg-opacity-95">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            
            {/* Title & Brand */}
            <div className="flex items-center space-x-3.5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 via-green-600 to-teal-700 flex items-center justify-center shadow-lg shadow-emerald-500/20 border border-emerald-400/30">
                <Sparkles className="w-5 h-5 text-white animate-pulse" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-xl font-bold text-white tracking-tight font-sans">
                    Master Engineering Syllabus
                  </h1>
                  <span className="px-2 py-0.5 text-xs font-mono font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full">
                    Roadmap 2026
                  </span>
                </div>
                <p className="text-xs text-slate-400">
                  Full-Stack • Gen AI • DevOps • System Design • DSA • CS Fundamentals
                </p>
              </div>
            </div>

            {/* Overall Progress Bar & Streak Indicator */}
            <div className="flex items-center gap-4 flex-wrap md:flex-nowrap">
              
              {/* Progress Bar Widget */}
              <div className="flex-1 min-w-[200px] max-w-xs bg-[#0d1117] border border-[#30363d] rounded-xl p-2.5 shadow-inner">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-slate-400 font-medium flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    Overall Progress
                  </span>
                  <span className="text-emerald-400 font-bold font-mono text-sm">
                    {overallPercentage}%
                  </span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden relative">
                  <div 
                    className="bg-gradient-to-r from-emerald-500 via-green-400 to-teal-300 h-2 rounded-full transition-all duration-500 ease-out shadow-sm shadow-emerald-400/50"
                    style={{ width: `${overallPercentage}%` }}
                  />
                </div>
                <div className="flex justify-between items-center text-[10px] text-slate-400 mt-1 font-mono">
                  <span>{completedTasksCount} / {totalTasksCount} tasks</span>
                  <span>{totalTasksCount - completedTasksCount} remaining</span>
                </div>
              </div>

              {/* Streak Badge */}
              <div className="bg-[#0d1117] border border-[#30363d] hover:border-amber-500/40 rounded-xl px-3.5 py-2 flex items-center gap-3 transition-colors shadow-sm group">
                <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 group-hover:scale-110 transition-transform">
                  <Flame className="w-5 h-5 fill-amber-500/20" />
                </div>
                <div>
                  <div className="text-[10px] font-medium text-slate-400 uppercase tracking-wider">
                    Streak
                  </div>
                  <div className="text-sm font-bold text-amber-400 font-mono flex items-center gap-1">
                    {streakStats.currentStreak} Days
                    <span className="text-[10px] font-normal text-slate-500 font-sans">
                      (Best: {streakStats.longestStreak}d)
                    </span>
                  </div>
                </div>
              </div>

              {/* Estimated Completion Date Pill */}
              <div className="hidden lg:flex bg-[#0d1117] border border-[#30363d] rounded-xl px-3 py-2 items-center gap-2.5 text-xs">
                <Calendar className="w-4 h-4 text-cyan-400" />
                <div>
                  <div className="text-[10px] text-slate-400 uppercase">Est. Completion</div>
                  <div className="font-mono text-slate-200 font-semibold">
                    {velocityStats.estimatedCompletionDate || 'N/A'}
                  </div>
                </div>
              </div>

              {/* Tab Navigation Buttons */}
              <div className="flex items-center bg-[#0d1117] p-1 rounded-xl border border-[#30363d]">
                <button
                  onClick={() => setActiveTab('syllabus')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg flex items-center gap-1.5 transition-all ${
                    activeTab === 'syllabus'
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 shadow-sm'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" />
                  Syllabus
                </button>
                <button
                  onClick={() => setActiveTab('analytics')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg flex items-center gap-1.5 transition-all ${
                    activeTab === 'analytics'
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 shadow-sm'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <BarChart3 className="w-3.5 h-3.5" />
                  Analytics
                </button>
              </div>

              {/* Action Buttons (Backup / Reset) */}
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setIsExportImportOpen(true)}
                  title="Export or Import Progress Backup"
                  className="p-2 text-slate-400 hover:text-emerald-400 hover:bg-[#0d1117] rounded-lg border border-transparent hover:border-[#30363d] transition-all"
                >
                  <Download className="w-4 h-4" />
                </button>

                <button
                  onClick={() => setShowConfirmReset(true)}
                  title="Reset Progress"
                  className="p-2 text-slate-400 hover:text-rose-400 hover:bg-[#0d1117] rounded-lg border border-transparent hover:border-[#30363d] transition-all"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>

            </div>

          </div>
        </div>
      </header>

      {/* Export / Import Modal */}
      {isExportImportOpen && (
        <ExportImportModal onClose={() => setIsExportImportOpen(false)} />
      )}

      {/* Reset Confirmation Modal */}
      {showConfirmReset && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="bg-[#161b22] border border-rose-500/30 rounded-2xl p-6 max-w-md w-full shadow-2xl">
            <h3 className="text-lg font-bold text-rose-400 flex items-center gap-2 mb-2">
              <RotateCcw className="w-5 h-5" />
              Reset All Progress?
            </h3>
            <p className="text-sm text-slate-300 mb-6 leading-relaxed">
              Are you sure you want to clear all completed checkboxes, notes, bookmarks, and activity logs? This action cannot be undone unless you have exported a JSON backup.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowConfirmReset(false)}
                className="px-4 py-2 text-xs font-semibold text-slate-300 hover:text-white bg-slate-800 rounded-xl transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  resetAllProgress();
                  setShowConfirmReset(false);
                }}
                className="px-4 py-2 text-xs font-semibold text-white bg-rose-600 hover:bg-rose-500 rounded-xl transition-colors shadow-lg shadow-rose-600/30"
              >
                Yes, Reset Everything
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
