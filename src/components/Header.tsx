import React, { useState } from 'react';
import { 
  Flame, 
  Download, 
  RotateCcw, 
  CheckCircle2, 
  Sparkles,
  Calendar,
  Menu
} from 'lucide-react';
import { useSyllabus } from '../context/SyllabusContext';
import { ExportImportModal } from './ExportImportModal';

interface HeaderProps {
  onOpenExportImport: () => void;
  onToggleMobileSidebar: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenExportImport, onToggleMobileSidebar }) => {
  const { 
    totalTasksCount, 
    completedTasksCount, 
    overallPercentage, 
    streakStats, 
    velocityStats,
    resetAllProgress 
  } = useSyllabus();

  const [showConfirmReset, setShowConfirmReset] = useState(false);

  return (
    <>
      <header className="bg-[#0e121a]/90 border-b border-[#1c2433] sticky top-0 z-30 shadow-xl backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center justify-between gap-4">
            
            {/* Left: Mobile Sidebar Toggle & Page Title */}
            <div className="flex items-center space-x-3">
              <button
                onClick={onToggleMobileSidebar}
                className="p-2 text-slate-400 hover:text-white rounded-lg bg-[#151b26] border border-[#1c2433] md:hidden"
                aria-label="Toggle Navigation Menu"
              >
                <Menu className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-600 via-indigo-600 to-cyan-600 flex items-center justify-center shadow-lg shadow-violet-500/20 border border-violet-400/30 shrink-0">
                  <Sparkles className="w-4 h-4 text-white animate-pulse" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h1 className="text-base sm:text-lg font-bold text-slate-100 tracking-tight font-sans">
                      Master Engineering Syllabus
                    </h1>
                    <span className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-mono font-semibold bg-violet-500/10 text-violet-300 border border-violet-500/20 rounded-full">
                      2026 Edition
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 hidden sm:block">
                    Full-Stack • Gen AI • DevOps • System Design • DSA • CS Fundamentals
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Quick Stats & Controls */}
            <div className="flex items-center gap-3">
              
              {/* Overall Progress Widget */}
              <div className="hidden sm:flex items-center gap-3 bg-[#07090e] border border-[#1c2433] rounded-xl px-3.5 py-1.5 shadow-inner">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <div className="min-w-[100px]">
                  <div className="flex justify-between items-center text-[11px] font-mono">
                    <span className="text-slate-400">Progress</span>
                    <span className="text-violet-400 font-bold">{overallPercentage}%</span>
                  </div>
                  <div className="w-full bg-[#151b26] rounded-full h-1.5 overflow-hidden border border-[#1c2433] mt-0.5">
                    <div 
                      className="bg-gradient-to-r from-violet-500 via-indigo-500 to-cyan-400 h-1.5 rounded-full transition-all duration-500"
                      style={{ width: `${overallPercentage}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Streak Badge */}
              <div className="bg-[#07090e] border border-[#1c2433] hover:border-amber-500/40 rounded-xl px-3 py-1.5 flex items-center gap-2 transition-colors shadow-sm">
                <Flame className="w-4 h-4 text-amber-400 fill-amber-400/20" />
                <span className="text-xs font-bold text-amber-400 font-mono">
                  {streakStats.currentStreak}d
                </span>
              </div>

              {/* Completion Date Pill */}
              <div className="hidden lg:flex bg-[#07090e] border border-[#1c2433] rounded-xl px-3 py-1.5 items-center gap-2 text-xs font-mono">
                <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                <span className="text-slate-300 text-[11px]">
                  Est: {velocityStats.estimatedCompletionDate || 'N/A'}
                </span>
              </div>

              {/* Action Buttons (Backup / Reset) */}
              <div className="flex items-center gap-1">
                <button
                  onClick={onOpenExportImport}
                  title="Backup / Restore JSON Data"
                  className="p-2 text-slate-400 hover:text-violet-400 hover:bg-[#151b26] rounded-lg border border-transparent hover:border-[#1c2433] transition-all"
                >
                  <Download className="w-4 h-4" />
                </button>

                <button
                  onClick={() => setShowConfirmReset(true)}
                  title="Reset Progress"
                  className="p-2 text-slate-400 hover:text-rose-400 hover:bg-[#151b26] rounded-lg border border-transparent hover:border-[#1c2433] transition-all"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>

            </div>

          </div>
        </div>
      </header>

      {/* Reset Confirmation Modal */}
      {showConfirmReset && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
          <div className="bg-[#0e121a] border border-rose-500/30 rounded-2xl p-6 max-w-md w-full shadow-2xl">
            <h3 className="text-lg font-bold text-rose-400 flex items-center gap-2 mb-2 font-sans">
              <RotateCcw className="w-5 h-5" />
              Reset All Progress?
            </h3>
            <p className="text-xs text-slate-300 mb-6 leading-relaxed">
              Are you sure you want to clear all completed checkboxes, notes, bookmarks, and activity logs? This action cannot be undone unless you have exported a JSON backup.
            </p>
            <div className="flex justify-end gap-3 font-mono">
              <button
                onClick={() => setShowConfirmReset(false)}
                className="px-4 py-2 text-xs font-semibold text-slate-300 hover:text-white bg-[#151b26] rounded-xl transition-colors border border-[#1c2433]"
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
