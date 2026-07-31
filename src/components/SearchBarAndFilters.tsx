import React from 'react';
import { 
  Search, 
  X, 
  Filter, 
  Star, 
  FileText, 
  CheckCircle2, 
  Clock, 
  ChevronDown, 
  ChevronUp,
  SlidersHorizontal
} from 'lucide-react';
import { useSyllabus } from '../context/SyllabusContext';

interface SearchBarAndFiltersProps {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  filterStatus: 'all' | 'incomplete' | 'completed' | 'bookmarked' | 'hasNotes';
  setFilterStatus: (status: 'all' | 'incomplete' | 'completed' | 'bookmarked' | 'hasNotes') => void;
  selectedModuleId: string;
  setSelectedModuleId: (modId: string) => void;
}

export const SearchBarAndFilters: React.FC<SearchBarAndFiltersProps> = ({
  searchQuery,
  setSearchQuery,
  filterStatus,
  setFilterStatus,
  selectedModuleId,
  setSelectedModuleId,
}) => {
  const { modules, expandAllModules, collapseAllModules } = useSyllabus();

  return (
    <div className="bg-[#0e121a] border border-[#1c2433] rounded-2xl p-4 shadow-xl flex flex-col gap-4">
      
      {/* Search Bar & Module Select */}
      <div className="flex flex-col sm:flex-row items-center gap-3">
        
        {/* Search Input */}
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search topics, micro-tasks, concepts, or tags (e.g., 'Docker', 'JWT', 'Binary Search')..."
            className="w-full bg-[#07090e] border border-[#1c2433] focus:border-violet-500 text-sm text-slate-100 placeholder-slate-500 rounded-xl pl-10 pr-10 py-2.5 transition-all outline-none font-sans"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white p-1 rounded-md"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Module Filter Select */}
        <div className="relative min-w-[200px] w-full sm:w-auto">
          <select
            value={selectedModuleId}
            onChange={(e) => setSelectedModuleId(e.target.value)}
            className="w-full bg-[#07090e] border border-[#1c2433] focus:border-violet-500 text-xs text-slate-200 rounded-xl px-3.5 py-2.5 outline-none appearance-none cursor-pointer pr-8 font-medium"
          >
            <option value="all">📚 All 14 Modules</option>
            {modules.map((m) => (
              <option key={m.id} value={m.id}>
                Module {m.moduleNumber}: {m.title}
              </option>
            ))}
          </select>
          <Filter className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>

      </div>

      {/* Filter Tabs & Accordion Controls */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-1 border-t border-[#1c2433]">
        
        {/* Status Filter Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
          
          <button
            onClick={() => setFilterStatus('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 whitespace-nowrap ${
              filterStatus === 'all'
                ? 'bg-violet-600/20 text-violet-300 border border-violet-500/30 font-semibold'
                : 'text-slate-400 hover:text-slate-200 hover:bg-[#151b26]'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            All Tasks
          </button>

          <button
            onClick={() => setFilterStatus('incomplete')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 whitespace-nowrap ${
              filterStatus === 'incomplete'
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30 font-semibold'
                : 'text-slate-400 hover:text-slate-200 hover:bg-[#151b26]'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            In Progress
          </button>

          <button
            onClick={() => setFilterStatus('completed')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 whitespace-nowrap ${
              filterStatus === 'completed'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-semibold'
                : 'text-slate-400 hover:text-slate-200 hover:bg-[#151b26]'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            Completed
          </button>

          <button
            onClick={() => setFilterStatus('bookmarked')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 whitespace-nowrap ${
              filterStatus === 'bookmarked'
                ? 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30 font-semibold'
                : 'text-slate-400 hover:text-slate-200 hover:bg-[#151b26]'
            }`}
          >
            <Star className="w-3.5 h-3.5 fill-yellow-400/20" />
            Bookmarked
          </button>

          <button
            onClick={() => setFilterStatus('hasNotes')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 whitespace-nowrap ${
              filterStatus === 'hasNotes'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-semibold'
                : 'text-slate-400 hover:text-slate-200 hover:bg-[#151b26]'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            With Notes
          </button>

        </div>

        {/* Expand / Collapse All Controls */}
        <div className="flex items-center gap-2 self-end sm:self-auto">
          <button
            onClick={expandAllModules}
            className="px-2.5 py-1 text-[11px] font-mono font-medium text-slate-400 hover:text-slate-200 hover:bg-[#151b26] rounded-lg border border-[#1c2433] flex items-center gap-1 transition-colors"
          >
            <ChevronDown className="w-3 h-3" />
            Expand All
          </button>

          <button
            onClick={collapseAllModules}
            className="px-2.5 py-1 text-[11px] font-mono font-medium text-slate-400 hover:text-slate-200 hover:bg-[#151b26] rounded-lg border border-[#1c2433] flex items-center gap-1 transition-colors"
          >
            <ChevronUp className="w-3 h-3" />
            Collapse All
          </button>
        </div>

      </div>

    </div>
  );
};
