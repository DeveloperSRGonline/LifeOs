import React, { useState } from 'react';
import { SyllabusProvider, useSyllabus } from './context/SyllabusContext';
import { Header } from './components/Header';
import { ContributionHeatmap } from './components/ContributionHeatmap';
import { SearchBarAndFilters } from './components/SearchBarAndFilters';
import { SyllabusTree } from './components/SyllabusTree';
import { AnalyticsDashboard } from './components/AnalyticsDashboard';
import { HeatmapModal } from './components/HeatmapModal';
import { NoteModal } from './components/NoteModal';
import { Sparkles, Terminal, BookOpen, Layers } from 'lucide-react';

const MainAppContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'syllabus' | 'analytics'>('syllabus');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'incomplete' | 'completed' | 'bookmarked' | 'hasNotes'>('all');
  const [selectedModuleId, setSelectedModuleId] = useState('all');

  const [selectedHeatmapDate, setSelectedHeatmapDate] = useState<string | null>(null);
  const [noteTaskModalInfo, setNoteTaskModalInfo] = useState<{ taskId: string; taskTitle: string } | null>(null);

  return (
    <div className="min-h-screen bg-[#0d1117] text-slate-100 font-sans selection:bg-emerald-500/30 selection:text-emerald-300">
      
      {/* App Navigation Header */}
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        
        {/* GitHub-Style Contribution Heatmap Grid */}
        <ContributionHeatmap onSelectDate={(dateStr) => setSelectedHeatmapDate(dateStr)} />

        {/* Tab Content Rendering */}
        {activeTab === 'syllabus' ? (
          <div className="space-y-6">
            
            {/* Search & Filter Controls */}
            <SearchBarAndFilters
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              filterStatus={filterStatus}
              setFilterStatus={setFilterStatus}
              selectedModuleId={selectedModuleId}
              setSelectedModuleId={setSelectedModuleId}
            />

            {/* Hierarchical Syllabus Accordion Tree */}
            <SyllabusTree
              searchQuery={searchQuery}
              filterStatus={filterStatus}
              selectedModuleId={selectedModuleId}
              onOpenNoteModal={(id, title) => setNoteTaskModalInfo({ taskId: id, taskTitle: title })}
            />

          </div>
        ) : (
          /* Analytics & Insights View */
          <AnalyticsDashboard />
        )}

      </main>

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

      {/* Footer */}
      <footer className="border-t border-[#21262d] bg-[#161b22] py-8 mt-12 text-center text-xs text-slate-400">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono">
          <div className="flex items-center gap-2 text-slate-300">
            <Terminal className="w-4 h-4 text-emerald-400" />
            <span>Master Engineering Roadmap & Syllabus Tracker</span>
          </div>
          <div className="text-slate-400">
            Linear / GitHub Aesthetic • LocalStorage Persistence • JSON Backup
          </div>
        </div>
      </footer>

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
