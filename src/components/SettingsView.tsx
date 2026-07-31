import React from 'react';
import { Settings, User, Bell, Palette, RefreshCw, Shield, Download, Upload } from 'lucide-react';

interface SettingsViewProps {
  onOpenExportImport: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({ onOpenExportImport }) => {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-[#0e121a] border border-[#1c2433] p-6 rounded-2xl shadow-xl space-y-1">
        <h1 className="text-lg font-bold text-slate-100 font-sans flex items-center gap-2">
          <Settings className="w-5 h-5 text-violet-400" />
          LifeOS Settings & Preferences
        </h1>
        <p className="text-xs text-slate-400">
          Manage your account defaults, sync engine, theme appearance, and JSON data backups.
        </p>
      </div>

      <div className="space-y-4">
        {/* Account / User */}
        <div className="bg-[#0e121a] border border-[#1c2433] rounded-2xl p-5 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-violet-600/20 text-violet-400 rounded-xl">
              <User className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-200">Account Authentication</div>
              <div className="text-[10px] font-mono text-slate-400">Single-User Local Mode (Clerk Integration ready)</div>
            </div>
          </div>
          <span className="text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-1 rounded-full">
            Active
          </span>
        </div>

        {/* Appearance */}
        <div className="bg-[#0e121a] border border-[#1c2433] rounded-2xl p-5 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-cyan-600/20 text-cyan-400 rounded-xl">
              <Palette className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-200">Appearance Theme</div>
              <div className="text-[10px] font-mono text-slate-400">Linear Darkish-Blackish Theme • Violet Accent</div>
            </div>
          </div>
          <span className="text-[10px] font-mono bg-[#151b26] text-slate-300 border border-[#1c2433] px-2.5 py-1 rounded-full">
            Dark Default
          </span>
        </div>

        {/* Sync Status */}
        <div className="bg-[#0e121a] border border-[#1c2433] rounded-2xl p-5 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-amber-600/20 text-amber-400 rounded-xl">
              <RefreshCw className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-200">Offline Sync & Storage</div>
              <div className="text-[10px] font-mono text-slate-400">LocalStorage Cached • Ready for Express / Dexie Sync</div>
            </div>
          </div>
          <span className="text-[10px] font-mono bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2.5 py-1 rounded-full">
            Local Cache
          </span>
        </div>

        {/* Export / Import */}
        <div className="bg-[#0e121a] border border-[#1c2433] rounded-2xl p-5 shadow-xl flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-emerald-600/20 text-emerald-400 rounded-xl">
              <Download className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-200">JSON Backup & Migration</div>
              <div className="text-[10px] font-mono text-slate-400">Export or restore all tasks, habits, and roadmap progress</div>
            </div>
          </div>
          <button
            onClick={onOpenExportImport}
            className="px-3.5 py-2 bg-violet-600 hover:bg-violet-500 text-white rounded-xl text-xs font-mono font-bold transition-all shadow-md"
          >
            Open Backup Dialog
          </button>
        </div>
      </div>
    </div>
  );
};
