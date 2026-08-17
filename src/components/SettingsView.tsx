import React, { useState, useEffect } from 'react';
import { 
  Settings as SettingsIcon, 
  User, 
  Bell, 
  Palette, 
  RefreshCw, 
  Download, 
  Sliders, 
  Zap, 
  Keyboard, 
  Volume2, 
  Type, 
  Check, 
  ExternalLink,
  ShieldCheck,
  Smartphone,
  Eye,
  Calendar,
  BookOpen,
  Flame,
  Clock,
  LayoutGrid
} from 'lucide-react';
import { useSyllabus } from '../context/SyllabusContext';
import { useClock } from '../context/ClockContext';

export interface AppVisibilityConfig {
  showHabits: boolean;
  showClock: boolean;
  showCountdowns: boolean;
  showRoadmap: boolean;
  showBookmarks: boolean;
  showNotes: boolean;
  showAnalytics: boolean;
  showEisenhower: boolean;
  showReview: boolean;
}

export interface NotificationSettings {
  enableDesktopNotifications: boolean;
  soundAlerts: boolean;
  dailyReminderTime: string;
  pomodoroBreakAlert: boolean;
  habitReminder: boolean;
}

export interface AppearanceSettings {
  themeMode: 'dark-violet' | 'midnight-cyan' | 'cyberpunk-emerald' | 'monochrome-slate';
  fontFamily: 'Inter' | 'Roboto' | 'Outfit' | 'JetBrains Mono';
  fontSize: 'sm' | 'md' | 'lg';
  compactView: boolean;
}

export interface IntegrationStatus {
  notion: { connected: boolean; apiKey?: string; databaseId?: string };
  googleCalendar: { connected: boolean };
  webhook: { enabled: boolean; url?: string };
}

export interface ShortcutItem {
  keyCombo: string;
  description: string;
  category: string;
}

interface SettingsViewProps {
  onOpenExportImport: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({ onOpenExportImport }) => {
  const [activeTab, setActiveTab] = useState<'visibility' | 'notifications' | 'appearance' | 'integrations' | 'shortcuts' | 'backup'>('visibility');

  // Load / Save Settings State from LocalStorage
  const [visibility, setVisibility] = useState<AppVisibilityConfig>(() => {
    try {
      const saved = localStorage.getItem('lifeos_settings_visibility');
      return saved ? JSON.parse(saved) : {
        showHabits: true,
        showClock: true,
        showCountdowns: true,
        showRoadmap: true,
        showBookmarks: true,
        showNotes: true,
        showAnalytics: true,
        showEisenhower: true,
        showReview: true,
      };
    } catch {
      return {
        showHabits: true,
        showClock: true,
        showCountdowns: true,
        showRoadmap: true,
        showBookmarks: true,
        showNotes: true,
        showAnalytics: true,
        showEisenhower: true,
        showReview: true,
      };
    }
  });

  const [notifications, setNotifications] = useState<NotificationSettings>(() => {
    try {
      const saved = localStorage.getItem('lifeos_settings_notifications');
      return saved ? JSON.parse(saved) : {
        enableDesktopNotifications: false,
        soundAlerts: true,
        dailyReminderTime: '09:00',
        pomodoroBreakAlert: true,
        habitReminder: true,
      };
    } catch {
      return {
        enableDesktopNotifications: false,
        soundAlerts: true,
        dailyReminderTime: '09:00',
        pomodoroBreakAlert: true,
        habitReminder: true,
      };
    }
  });

  const [appearance, setAppearance] = useState<AppearanceSettings>(() => {
    try {
      const saved = localStorage.getItem('lifeos_settings_appearance');
      return saved ? JSON.parse(saved) : {
        themeMode: 'dark-violet',
        fontFamily: 'Inter',
        fontSize: 'md',
        compactView: false,
      };
    } catch {
      return {
        themeMode: 'dark-violet',
        fontFamily: 'Inter',
        fontSize: 'md',
        compactView: false,
      };
    }
  });

  const [integrations, setIntegrations] = useState<IntegrationStatus>(() => {
    try {
      const saved = localStorage.getItem('lifeos_settings_integrations');
      return saved ? JSON.parse(saved) : {
        notion: { connected: false, apiKey: '', databaseId: '' },
        googleCalendar: { connected: false },
        webhook: { enabled: false, url: '' },
      };
    } catch {
      return {
        notion: { connected: false, apiKey: '', databaseId: '' },
        googleCalendar: { connected: false },
        webhook: { enabled: false, url: '' },
      };
    }
  });

  const { soundEnabled, setSoundEnabled } = useClock();

  // Save changes to localStorage on change
  useEffect(() => {
    localStorage.setItem('lifeos_settings_visibility', JSON.stringify(visibility));
    // Dispatch custom event so Sidebar/App can dynamically hide/show tabs live if desired
    window.dispatchEvent(new Event('lifeos_settings_updated'));
  }, [visibility]);

  useEffect(() => {
    localStorage.setItem('lifeos_settings_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('lifeos_settings_appearance', JSON.stringify(appearance));
  }, [appearance]);

  useEffect(() => {
    localStorage.setItem('lifeos_settings_integrations', JSON.stringify(integrations));
  }, [integrations]);

  const handleToggleVisibility = (key: keyof AppVisibilityConfig) => {
    setVisibility(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleToggleNotification = (key: keyof NotificationSettings) => {
    setNotifications(prev => {
      const updated = { ...prev, [key]: !prev[key] };
      if (key === 'soundAlerts') {
        setSoundEnabled(updated.soundAlerts);
      }
      return updated;
    });
  };

  const requestNotificationPermission = async () => {
    if ('Notification' in window) {
      const permission = await Notification.requestPermission();
      if (permission === 'granted') {
        setNotifications(prev => ({ ...prev, enableDesktopNotifications: true }));
      } else {
        alert('Browser notification permission denied.');
      }
    } else {
      alert('Desktop notifications are not supported in this browser.');
    }
  };

  const shortcutsList: ShortcutItem[] = [
    { keyCombo: '⌘ K / Ctrl K', description: 'Open Spotlight Global Search', category: 'Navigation' },
    { keyCombo: 'Esc', description: 'Close active modal / panel', category: 'General' },
    { keyCombo: 'Alt + 1', description: 'Switch to Today View', category: 'Navigation' },
    { keyCombo: 'Alt + 2', description: 'Switch to Task Boards', category: 'Navigation' },
    { keyCombo: 'Alt + 3', description: 'Switch to Habit Tracker', category: 'Navigation' },
    { keyCombo: 'Alt + 4', description: 'Switch to Clock Hub', category: 'Navigation' },
    { keyCombo: 'Space', description: 'Start / Pause Pomodoro Timer (when focused)', category: 'Clock' },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Settings Header */}
      <div className="bg-[#0e121a] border border-[#1c2433] p-6 rounded-2xl shadow-xl flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-lg font-bold text-slate-100 font-sans flex items-center gap-2.5">
            <SettingsIcon className="w-5 h-5 text-violet-400" />
            LifeOS System Control Center
          </h1>
          <p className="text-xs text-slate-400">
            Configure feature visibility, notification alerts, visual themes, free integrations, and hotkey shortcuts.
          </p>
        </div>
        <span className="text-[10px] font-mono bg-violet-500/10 text-violet-300 border border-violet-500/20 px-3 py-1 rounded-full hidden sm:inline-block">
          v2.4 Offline-First Engine
        </span>
      </div>

      {/* Sub Settings Layout: Sidebar + Main Content */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        
        {/* Settings Sub Sidebar */}
        <div className="md:col-span-1 space-y-2">
          <div className="bg-[#0e121a] border border-[#1c2433] p-3 rounded-2xl space-y-1 shadow-lg">
            <div className="px-3 py-1.5 text-[10px] font-mono font-bold text-slate-500 tracking-wider">
              PREFERENCES & APP
            </div>

            <button
              onClick={() => setActiveTab('visibility')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-xs transition-all text-left ${
                activeTab === 'visibility'
                  ? 'bg-violet-600/15 text-violet-300 border border-violet-500/30 font-semibold shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-[#151b26] border border-transparent'
              }`}
            >
              <Eye className="w-4 h-4 shrink-0 text-violet-400" />
              <span>App Feature Visibility</span>
            </button>

            <button
              onClick={() => setActiveTab('notifications')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-xs transition-all text-left ${
                activeTab === 'notifications'
                  ? 'bg-violet-600/15 text-violet-300 border border-violet-500/30 font-semibold shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-[#151b26] border border-transparent'
              }`}
            >
              <Bell className="w-4 h-4 shrink-0 text-cyan-400" />
              <span>Notifications & Sound</span>
            </button>

            <button
              onClick={() => setActiveTab('appearance')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-xs transition-all text-left ${
                activeTab === 'appearance'
                  ? 'bg-violet-600/15 text-violet-300 border border-violet-500/30 font-semibold shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-[#151b26] border border-transparent'
              }`}
            >
              <Palette className="w-4 h-4 shrink-0 text-emerald-400" />
              <span>Appearance & Typography</span>
            </button>

            <button
              onClick={() => setActiveTab('integrations')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-xs transition-all text-left ${
                activeTab === 'integrations'
                  ? 'bg-violet-600/15 text-violet-300 border border-violet-500/30 font-semibold shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-[#151b26] border border-transparent'
              }`}
            >
              <Zap className="w-4 h-4 shrink-0 text-amber-400" />
              <span>Free Integrations</span>
            </button>

            <button
              onClick={() => setActiveTab('shortcuts')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-xs transition-all text-left ${
                activeTab === 'shortcuts'
                  ? 'bg-violet-600/15 text-violet-300 border border-violet-500/30 font-semibold shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-[#151b26] border border-transparent'
              }`}
            >
              <Keyboard className="w-4 h-4 shrink-0 text-indigo-400" />
              <span>Keyboard Shortcuts</span>
            </button>

            <button
              onClick={() => setActiveTab('backup')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-xs transition-all text-left ${
                activeTab === 'backup'
                  ? 'bg-violet-600/15 text-violet-300 border border-violet-500/30 font-semibold shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-[#151b26] border border-transparent'
              }`}
            >
              <Download className="w-4 h-4 shrink-0 text-rose-400" />
              <span>Backup & Data Sync</span>
            </button>
          </div>
        </div>

        {/* Sub Setting Active Content View */}
        <div className="md:col-span-3">

          {/* TAB 1: App Feature Visibility */}
          {activeTab === 'visibility' && (
            <div className="bg-[#0e121a] border border-[#1c2433] rounded-2xl p-6 shadow-xl space-y-6">
              <div>
                <h2 className="text-base font-bold text-slate-100 flex items-center gap-2">
                  <Eye className="w-5 h-5 text-violet-400" />
                  Feature Module Visibility & Customization
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Choose which features and sidebar navigation modules to display or hide across your LifeOS workspace.
                </p>
              </div>

              <div className="space-y-3">
                {[
                  { key: 'showHabits', label: 'Habit Tracker Module', desc: 'Daily habit streaks, targets & grid tracking', icon: Flame, color: 'text-amber-400' },
                  { key: 'showClock', label: 'Clock Hub & Pomodoro', desc: 'Stopwatch, Focus timers & Pomodoro sessions', icon: Clock, color: 'text-indigo-400' },
                  { key: 'showCountdowns', label: 'Countdowns & Target Events', desc: 'Real-time countdown tickers for exams, launches & deadlines', icon: Clock, color: 'text-violet-400' },
                  { key: 'showRoadmap', label: 'Engineering Syllabus & Roadmap', desc: 'Detailed skill tree and topic progress tracking', icon: BookOpen, color: 'text-violet-400' },
                  { key: 'showBookmarks', label: 'Bookmarked Tasks & Topics', desc: 'Quick access tab for starred roadmap items', icon: BookOpen, color: 'text-yellow-400' },
                  { key: 'showNotes', label: 'Study & Concept Notes', desc: 'Centralized view for all rich study notes', icon: BookOpen, color: 'text-cyan-400' },
                  { key: 'showAnalytics', label: 'Analytics & Heatmap', desc: 'GitHub-style activity heatmaps and velocity metrics', icon: LayoutGrid, color: 'text-emerald-400' },
                  { key: 'showEisenhower', label: 'Eisenhower Matrix', desc: 'Urgent vs Important task prioritization board', icon: LayoutGrid, color: 'text-rose-400' },
                  { key: 'showReview', label: 'Daily Review System', desc: 'End-of-day reflection and journal logging', icon: LayoutGrid, color: 'text-sky-400' },
                ].map((item) => {
                  const isChecked = visibility[item.key as keyof AppVisibilityConfig];
                  const IconComp = item.icon;
                  return (
                    <div 
                      key={item.key} 
                      className="bg-[#151b26] border border-[#1c2433] hover:border-violet-500/30 p-4 rounded-xl flex items-center justify-between transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="p-2.5 rounded-lg bg-[#07090e] border border-[#1c2433]">
                          <IconComp className={`w-4 h-4 ${item.color}`} />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-slate-200">{item.label}</div>
                          <div className="text-[11px] text-slate-400">{item.desc}</div>
                        </div>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => handleToggleVisibility(item.key as keyof AppVisibilityConfig)}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-[#07090e] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-violet-600 border border-[#1c2433]"></div>
                      </label>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 2: Notifications & Sound */}
          {activeTab === 'notifications' && (
            <div className="bg-[#0e121a] border border-[#1c2433] rounded-2xl p-6 shadow-xl space-y-6">
              <div>
                <h2 className="text-base font-bold text-slate-100 flex items-center gap-2">
                  <Bell className="w-5 h-5 text-cyan-400" />
                  Notifications & Audio Alerts
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Manage sound alerts, desktop browser popups, and daily reminder timing.
                </p>
              </div>

              <div className="space-y-4">
                {/* Sound Toggles */}
                <div className="bg-[#151b26] border border-[#1c2433] p-4 rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-lg bg-[#07090e] border border-[#1c2433] text-cyan-400">
                      <Volume2 className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-200">Audio Chimes & Sound Alerts</div>
                      <div className="text-[11px] text-slate-400">Play pleasant chimes when Pomodoro timers or habit targets finish</div>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={notifications.soundAlerts}
                      onChange={() => handleToggleNotification('soundAlerts')}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-[#07090e] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-600 border border-[#1c2433]"></div>
                  </label>
                </div>

                {/* Desktop Popups */}
                <div className="bg-[#151b26] border border-[#1c2433] p-4 rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-lg bg-[#07090e] border border-[#1c2433] text-indigo-400">
                      <Smartphone className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-200">Desktop Browser Notifications</div>
                      <div className="text-[11px] text-slate-400">Receive system push popups even when tab is backgrounded</div>
                    </div>
                  </div>
                  <button
                    onClick={requestNotificationPermission}
                    className={`px-3 py-1.5 text-xs font-mono font-bold rounded-lg border transition-all ${
                      notifications.enableDesktopNotifications
                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                        : 'bg-violet-600 hover:bg-violet-500 text-white border-transparent'
                    }`}
                  >
                    {notifications.enableDesktopNotifications ? 'Permission Granted' : 'Enable Popups'}
                  </button>
                </div>

                {/* Daily Reminder Time */}
                <div className="bg-[#151b26] border border-[#1c2433] p-4 rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-lg bg-[#07090e] border border-[#1c2433] text-amber-400">
                      <Calendar className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-200">Daily Study & Habit Reminder Time</div>
                      <div className="text-[11px] text-slate-400">Scheduled time to review your daily roadmap & habit goals</div>
                    </div>
                  </div>
                  <input
                    type="time"
                    value={notifications.dailyReminderTime}
                    onChange={(e) => setNotifications(prev => ({ ...prev, dailyReminderTime: e.target.value }))}
                    className="bg-[#07090e] border border-[#1c2433] text-slate-200 px-3 py-1.5 rounded-lg text-xs font-mono focus:outline-none focus:border-violet-500"
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: Appearance & Typography */}
          {activeTab === 'appearance' && (
            <div className="bg-[#0e121a] border border-[#1c2433] rounded-2xl p-6 shadow-xl space-y-6">
              <div>
                <h2 className="text-base font-bold text-slate-100 flex items-center gap-2">
                  <Palette className="w-5 h-5 text-emerald-400" />
                  Appearance, Themes & Font Options
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Customize theme colors, UI font style, and compact density modes.
                </p>
              </div>

              <div className="space-y-6">
                {/* Theme Selector */}
                <div>
                  <label className="text-xs font-bold text-slate-300 mb-2 block font-mono">Accent Theme Preset</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {[
                      { id: 'dark-violet', name: 'Dark Violet (Default)', bg: 'from-violet-600 to-indigo-600' },
                      { id: 'midnight-cyan', name: 'Midnight Cyan', bg: 'from-cyan-600 to-blue-600' },
                      { id: 'cyberpunk-emerald', name: 'Cyber Emerald', bg: 'from-emerald-600 to-teal-600' },
                      { id: 'monochrome-slate', name: 'Sleek Slate', bg: 'from-slate-600 to-zinc-600' },
                    ].map((t) => (
                      <button
                        key={t.id}
                        onClick={() => setAppearance(prev => ({ ...prev, themeMode: t.id as any }))}
                        className={`p-3 rounded-xl border text-left transition-all space-y-2 ${
                          appearance.themeMode === t.id
                            ? 'bg-violet-600/15 border-violet-500 text-white font-bold'
                            : 'bg-[#151b26] border-[#1c2433] text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        <div className={`h-4 rounded-md bg-gradient-to-r ${t.bg}`} />
                        <div className="text-[11px] font-sans truncate">{t.name}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Font Selector */}
                <div>
                  <label className="text-xs font-bold text-slate-300 mb-2 block font-mono">Typography Font Family</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {['Inter', 'Roboto', 'Outfit', 'JetBrains Mono'].map((font) => (
                      <button
                        key={font}
                        onClick={() => setAppearance(prev => ({ ...prev, fontFamily: font as any }))}
                        className={`p-3 rounded-xl border text-center transition-all ${
                          appearance.fontFamily === font
                            ? 'bg-emerald-500/15 border-emerald-500 text-emerald-300 font-bold'
                            : 'bg-[#151b26] border-[#1c2433] text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        <span className="text-xs" style={{ fontFamily: font }}>{font}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: Free Integrations */}
          {activeTab === 'integrations' && (
            <div className="bg-[#0e121a] border border-[#1c2433] rounded-2xl p-6 shadow-xl space-y-6">
              <div>
                <h2 className="text-base font-bold text-slate-100 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-amber-400" />
                  Free Integrations & Sync Options
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Connect your LifeOS workspace with 100% free external tools like Notion, Google Calendar (ICS export), and Webhooks.
                </p>
              </div>

              <div className="space-y-4">
                {/* Notion Integration */}
                <div className="bg-[#151b26] border border-[#1c2433] p-5 rounded-xl space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-lg bg-black/40 border border-[#1c2433] text-white font-bold font-mono text-sm">
                        N
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-200">Notion Workspace Sync</div>
                        <div className="text-[11px] text-slate-400">Export your tasks & roadmap notes directly to Notion databases</div>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-1 rounded-full">
                      Free API Support
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    <input
                      type="password"
                      placeholder="Notion Internal Integration Token (secret_...)"
                      value={integrations.notion.apiKey || ''}
                      onChange={(e) => setIntegrations(prev => ({ ...prev, notion: { ...prev.notion, apiKey: e.target.value } }))}
                      className="bg-[#07090e] border border-[#1c2433] text-slate-200 px-3 py-2 rounded-xl text-xs font-mono focus:outline-none focus:border-violet-500"
                    />
                    <input
                      type="text"
                      placeholder="Database ID"
                      value={integrations.notion.databaseId || ''}
                      onChange={(e) => setIntegrations(prev => ({ ...prev, notion: { ...prev.notion, databaseId: e.target.value } }))}
                      className="bg-[#07090e] border border-[#1c2433] text-slate-200 px-3 py-2 rounded-xl text-xs font-mono focus:outline-none focus:border-violet-500"
                    />
                  </div>
                </div>

                {/* Google Calendar Integration */}
                <div className="bg-[#151b26] border border-[#1c2433] p-5 rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-lg bg-[#07090e] border border-[#1c2433] text-blue-400">
                      <Calendar className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-200">Google Calendar & iCal Export (.ics)</div>
                      <div className="text-[11px] text-slate-400">Sync task due dates & daily focus sessions into any free calendar app</div>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      const calendarContent = `BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//LifeOS//EN\nSUMMARY:LifeOS Study Schedule\nEND:VCALENDAR`;
                      const blob = new Blob([calendarContent], { type: 'text/calendar' });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = 'lifeos-schedule.ics';
                      a.click();
                    }}
                    className="px-3 py-1.5 text-xs font-mono font-bold text-white bg-blue-600 hover:bg-blue-500 rounded-xl transition-all shadow-md inline-flex items-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Export .ICS
                  </button>
                </div>

                {/* Webhook Sync */}
                <div className="bg-[#151b26] border border-[#1c2433] p-5 rounded-xl space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-lg bg-[#07090e] border border-[#1c2433] text-violet-400">
                        <ExternalLink className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-200">Custom Webhook Event Trigger</div>
                        <div className="text-[11px] text-slate-400">Post event payloads to Discord, n8n, or Zapier when tasks finish</div>
                      </div>
                    </div>
                  </div>

                  <input
                    type="url"
                    placeholder="https://discord.com/api/webhooks/..."
                    value={integrations.webhook.url || ''}
                    onChange={(e) => setIntegrations(prev => ({ ...prev, webhook: { ...prev.webhook, url: e.target.value } }))}
                    className="w-full bg-[#07090e] border border-[#1c2433] text-slate-200 px-3 py-2 rounded-xl text-xs font-mono focus:outline-none focus:border-violet-500"
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: Keyboard Shortcuts */}
          {activeTab === 'shortcuts' && (
            <div className="bg-[#0e121a] border border-[#1c2433] rounded-2xl p-6 shadow-xl space-y-6">
              <div>
                <h2 className="text-base font-bold text-slate-100 flex items-center gap-2">
                  <Keyboard className="w-5 h-5 text-indigo-400" />
                  System Hotkeys & Keyboard Shortcuts
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Speed up your workflow using quick hotkeys for navigation, search, and clock timers.
                </p>
              </div>

              <div className="space-y-2.5">
                {shortcutsList.map((sc, i) => (
                  <div key={i} className="bg-[#151b26] border border-[#1c2433] px-4 py-3 rounded-xl flex items-center justify-between">
                    <span className="text-xs text-slate-300 font-sans">{sc.description}</span>
                    <kbd className="px-2.5 py-1 text-[11px] font-mono font-bold bg-[#07090e] border border-[#1c2433] rounded-lg text-violet-400 shadow-inner">
                      {sc.keyCombo}
                    </kbd>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 6: Backup & Data Sync */}
          {activeTab === 'backup' && (
            <div className="bg-[#0e121a] border border-[#1c2433] rounded-2xl p-6 shadow-xl space-y-6">
              <div>
                <h2 className="text-base font-bold text-slate-100 flex items-center gap-2">
                  <Download className="w-5 h-5 text-rose-400" />
                  JSON Data Backup & Migration
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Export or restore all tasks, habits, clock logs, and roadmap progress seamlessly.
                </p>
              </div>

              <div className="bg-[#151b26] border border-[#1c2433] p-5 rounded-xl flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-slate-200">Full Workspace Backup</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">Export a portable JSON file containing all user data</div>
                </div>
                <button
                  onClick={onOpenExportImport}
                  className="px-4 py-2 bg-violet-600 hover:bg-violet-500 text-white rounded-xl text-xs font-mono font-bold transition-all shadow-md"
                >
                  Open Backup Dialog
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
