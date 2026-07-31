import React, { useState } from 'react';
import { SyllabusProvider } from './context/SyllabusContext';
import { TasksProvider } from './context/TasksContext';
import { HabitsProvider } from './context/HabitsContext';
import { ClockProvider } from './context/ClockContext';

import { Header } from './components/Header';
import { Sidebar, NavFeature } from './components/Sidebar';
import { SpotlightSearch } from './components/SpotlightSearch';
import { TodayView } from './components/TodayView';
import { TasksView } from './components/TasksView';
import { TaskDetailPanel } from './components/TaskDetailPanel';
import { HabitsView } from './components/HabitsView';
import { ClockHub } from './components/ClockHub';
import { EisenhowerMatrix } from './components/EisenhowerMatrix';
import { DailyReview } from './components/DailyReview';
import { SettingsView } from './components/SettingsView';

import { ContributionHeatmap } from './components/ContributionHeatmap';
import { SearchBarAndFilters } from './components/SearchBarAndFilters';
import { SyllabusTree } from './components/SyllabusTree';
import { AnalyticsDashboard } from './components/AnalyticsDashboard';
import { BookmarksView } from './components/BookmarksView';
import { NotesView } from './components/NotesView';
import { HeatmapModal } from './components/HeatmapModal';
import { NoteModal } from './components/NoteModal';
import { ExportImportModal } from './components/ExportImportModal';
import { Terminal } from 'lucide-react';
import { LifeTask } from './types';

const MainAppContent: React.FC = () => {
  const [activeFeature, setActiveFeature] = useState<NavFeature>('today');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  // Spotlight Search
  const [isSpotlightOpen, setIsSpotlightOpen] = useState(false);

  // Task Detail Slide-in Panel
  const [selectedTaskForDetail, setSelectedTaskForDetail] = useState<LifeTask | null>(null);

  // Search & Filters state for Roadmap
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'incomplete' | 'completed' | 'bookmarked' | 'hasNotes'>('all');
  const [selectedModuleId, setSelectedModuleId] = useState('all');

  // Modals state
  const [selectedHeatmapDate, setSelectedHeatmapDate] = useState<string | null>(null);
  const [noteTaskModalInfo, setNoteTaskModalInfo] = useState<{ taskId: string; taskTitle: string } | null>(null);
  const [isExportImportOpen, setIsExportImportOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 font-sans flex flex-col selection:bg-violet-500/30 selection:text-violet-300">
      
      {/* Collapsible Left Sidebar */}
      <Sidebar
        activeFeature={activeFeature}
        setActiveFeature={(feat) => {
          setActiveFeature(feat);
          setIsMobileSidebarOpen(false);
        }}
        isCollapsed={isSidebarCollapsed}
        setIsCollapsed={setIsSidebarCollapsed}
        onOpenSpotlight={() => setIsSpotlightOpen(true)}
      />

      {/* Main Content Layout Container */}
      <div 
        className={`flex-1 flex flex-col transition-all duration-300 ${
          isSidebarCollapsed ? 'md:ml-16' : 'md:ml-64'
        }`}
      >
        {/* Sticky Top Header */}
        <Header 
          onOpenExportImport={() => setIsExportImportOpen(true)}
          onToggleMobileSidebar={() => setIsMobileSidebarOpen(prev => !prev)}
        />

        {/* Dynamic Feature Views */}
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
          
          {/* Today Overview */}
          {activeFeature === 'today' && (
            <TodayView
              onNavigate={(feat) => setActiveFeature(feat)}
              onOpenTaskDetail={(t) => setSelectedTaskForDetail(t)}
            />
          )}

          {/* Inbox / Task Boards / Next 7 Days */}
          {(activeFeature === 'inbox' || activeFeature === 'tasks' || activeFeature === 'next7') && (
            <TasksView
              onOpenTaskDetail={(t) => setSelectedTaskForDetail(t)}
              filterView={activeFeature === 'inbox' ? 'inbox' : activeFeature === 'next7' ? 'next7' : 'all'}
            />
          )}

          {/* Habit Tracker */}
          {activeFeature === 'habits' && (
            <HabitsView />
          )}

          {/* Clock Hub (Pomodoro / Focus / Stopwatch) */}
          {activeFeature === 'clock' && (
            <ClockHub />
          )}

          {/* Roadmap (Engineering Syllabus) */}
          {activeFeature === 'syllabus' && (
            <div className="space-y-6">
              <SearchBarAndFilters
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                filterStatus={filterStatus}
                setFilterStatus={setFilterStatus}
                selectedModuleId={selectedModuleId}
                setSelectedModuleId={setSelectedModuleId}
              />
              <SyllabusTree
                searchQuery={searchQuery}
                filterStatus={filterStatus}
                selectedModuleId={selectedModuleId}
                onOpenNoteModal={(id, title) => setNoteTaskModalInfo({ taskId: id, taskTitle: title })}
              />
            </div>
          )}

          {/* Analytics View */}
          {activeFeature === 'analytics' && (
            <div className="space-y-6">
              <ContributionHeatmap onSelectDate={(d) => setSelectedHeatmapDate(d)} />
              <AnalyticsDashboard />
            </div>
          )}

          {/* Eisenhower Matrix View */}
          {activeFeature === 'eisenhower' && (
            <EisenhowerMatrix onOpenTaskDetail={(t) => setSelectedTaskForDetail(t)} />
          )}

          {/* Daily Review */}
          {activeFeature === 'review' && (
            <DailyReview />
          )}

          {/* Bookmarks View */}
          {activeFeature === 'bookmarks' && (
            <BookmarksView onOpenNoteModal={(id, title) => setNoteTaskModalInfo({ taskId: id, taskTitle: title })} />
          )}

          {/* Study Notes View */}
          {activeFeature === 'notes' && (
            <NotesView onOpenNoteModal={(id, title) => setNoteTaskModalInfo({ taskId: id, taskTitle: title })} />
          )}

          {/* Settings View */}
          {activeFeature === 'settings' && (
            <SettingsView onOpenExportImport={() => setIsExportImportOpen(true)} />
          )}

          {/* Backup View */}
          {activeFeature === 'backup' && (
            <div className="my-6 space-y-4">
              <div className="bg-[#0e121a] border border-[#1c2433] rounded-2xl p-6 shadow-xl text-center max-w-xl mx-auto space-y-4">
                <div className="w-12 h-12 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center mx-auto text-violet-400">
                  <Terminal className="w-6 h-6" />
                </div>
                <h2 className="text-lg font-bold text-slate-100 font-sans">Data Backup & Sync Management</h2>
                <p className="text-xs text-slate-400 leading-relaxed font-sans">
                  All your LifeOS tasks, habits, clock sessions, notes, and roadmap progress are automatically cached in local storage. Export a JSON file anytime to back up or transfer your state.
                </p>
                <button
                  onClick={() => setIsExportImportOpen(true)}
                  className="px-5 py-2.5 text-xs font-bold text-white bg-violet-600 hover:bg-violet-500 rounded-xl transition-colors shadow-lg shadow-violet-600/30 inline-flex items-center gap-2 font-mono"
                >
                  Open Backup / Restore Dialog
                </button>
              </div>
            </div>
          )}

        </main>

        {/* Footer */}
        <footer className="border-t border-[#1c2433] bg-[#0e121a] py-6 mt-12 text-center text-xs text-slate-400">
          <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono">
            <div className="flex items-center gap-2 text-slate-300">
              <Terminal className="w-4 h-4 text-violet-400" />
              <span>LifeOS v2.0 • Personal Life & Engineering Hub</span>
            </div>
            <div className="text-slate-400 text-[11px]">
              Offline-First LocalStorage Sync • Dark Violet Aesthetic
            </div>
          </div>
        </footer>
      </div>

      {/* Task Detail Slide-in Panel */}
      <TaskDetailPanel
        task={selectedTaskForDetail}
        onClose={() => setSelectedTaskForDetail(null)}
      />

      {/* Spotlight Search Modal */}
      <SpotlightSearch
        isOpen={isSpotlightOpen}
        onClose={() => setIsSpotlightOpen(false)}
        onNavigate={(feat) => setActiveFeature(feat)}
      />

      {/* Heatmap Date Detail Modal */}
      {selectedHeatmapDate && (
        <HeatmapModal
          dateString={selectedHeatmapDate}
          onClose={() => setSelectedHeatmapDate(null)}
        />
      )}

      {/* Task Note Modal */}
      {noteTaskModalInfo && (
        <NoteModal
          taskId={noteTaskModalInfo.taskId}
          taskTitle={noteTaskModalInfo.taskTitle}
          onClose={() => setNoteTaskModalInfo(null)}
        />
      )}

      {/* Export / Import Data Modal */}
      {isExportImportOpen && (
        <ExportImportModal onClose={() => setIsExportImportOpen(false)} />
      )}

    </div>
  );
};

export default function App() {
  return (
    <SyllabusProvider>
      <TasksProvider>
        <HabitsProvider>
          <ClockProvider>
            <MainAppContent />
          </ClockProvider>
        </HabitsProvider>
      </TasksProvider>
    </SyllabusProvider>
  );
}
