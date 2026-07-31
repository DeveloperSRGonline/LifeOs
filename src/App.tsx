import React, { useState } from 'react';
import { SyllabusProvider } from './context/SyllabusContext';
import { Header } from './components/Header';
import { Sidebar, NavFeature } from './components/Sidebar';
import { ContributionHeatmap } from './components/ContributionHeatmap';
import { SearchBarAndFilters } from './components/SearchBarAndFilters';
import { SyllabusTree } from './components/SyllabusTree';
import { AnalyticsDashboard } from './components/AnalyticsDashboard';
import { BookmarksView } from './components/BookmarksView';
import { NotesView } from './components/NotesView';
import { StreakView } from './components/StreakView';
import { HeatmapModal } from './components/HeatmapModal';
import { NoteModal } from './components/NoteModal';
import { ExportImportModal } from './components/ExportImportModal';
import { Terminal } from 'lucide-react';

const MainAppContent: React.FC = () => {
  const [activeFeature, setActiveFeature] = useState<NavFeature>('syllabus');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  // Search & Filters state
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
      />

      {/* Main Content Layout Container (offset by sidebar width) */}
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
          
          {/* Dashboard / Overview View */}
          {activeFeature === 'dashboard' && (
            <div className="space-y-6">
              <ContributionHeatmap onSelectDate={(d) => setSelectedHeatmapDate(d)} />
              <AnalyticsDashboard />
            </div>
          )}

          {/* Syllabus View */}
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

          {/* Search View */}
          {activeFeature === 'search' && (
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
            <AnalyticsDashboard />
          )}

          {/* Bookmarks View */}
          {activeFeature === 'bookmarks' && (
            <BookmarksView onOpenNoteModal={(id, title) => setNoteTaskModalInfo({ taskId: id, taskTitle: title })} />
          )}

          {/* Notes View */}
          {activeFeature === 'notes' && (
            <NotesView onOpenNoteModal={(id, title) => setNoteTaskModalInfo({ taskId: id, taskTitle: title })} />
          )}

          {/* Streak View */}
          {activeFeature === 'streak' && (
            <StreakView onSelectDate={(d) => setSelectedHeatmapDate(d)} />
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
                  All your progress, completed topics, activity heatmaps, notes, and bookmarks are automatically saved to your browser's local storage. Export a JSON file anytime to back up your data or transfer it to another browser.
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
              <span>Master Engineering Roadmap & Syllabus OS</span>
            </div>
            <div className="text-slate-400 text-[11px]">
              Linear Darkish-Blackish Theme • Violet Accent • LocalStorage Persistence
            </div>
          </div>
        </footer>
      </div>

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
      <MainAppContent />
    </SyllabusProvider>
  );
}
