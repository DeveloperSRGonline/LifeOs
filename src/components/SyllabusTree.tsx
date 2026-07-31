import React from 'react';
import { 
  ChevronDown, 
  ChevronRight, 
  Check, 
  Star, 
  FileText, 
  Globe, 
  Code, 
  Palette, 
  Cpu, 
  Layers, 
  Server, 
  Sparkles, 
  Cloud, 
  Shield, 
  Grid, 
  Binary, 
  Calculator, 
  Database, 
  Rocket,
  Clock,
  BookOpen
} from 'lucide-react';
import { useSyllabus } from '../context/SyllabusContext';
import { Task } from '../types';

interface SyllabusTreeProps {
  searchQuery: string;
  filterStatus: 'all' | 'incomplete' | 'completed' | 'bookmarked' | 'hasNotes';
  selectedModuleId: string;
  onOpenNoteModal: (taskId: string, taskTitle: string) => void;
}

export const SyllabusTree: React.FC<SyllabusTreeProps> = ({
  searchQuery,
  filterStatus,
  selectedModuleId,
  onOpenNoteModal,
}) => {
  const { 
    modules, 
    completedTaskIds, 
    bookmarkedTaskIds, 
    taskNotes, 
    collapsedModules, 
    toggleModuleCollapse, 
    toggleTaskCompletion, 
    toggleBookmark,
    getModuleProgress
  } = useSyllabus();

  // Helper to map string iconName to Lucide icon
  const renderModuleIcon = (iconName: string) => {
    const props = { className: "w-5 h-5" };
    switch (iconName) {
      case 'Globe': return <Globe {...props} />;
      case 'Code': return <Code {...props} />;
      case 'Palette': return <Palette {...props} />;
      case 'Cpu': return <Cpu {...props} />;
      case 'Layers': return <Layers {...props} />;
      case 'Server': return <Server {...props} />;
      case 'Sparkles': return <Sparkles {...props} />;
      case 'Cloud': return <Cloud {...props} />;
      case 'Shield': return <Shield {...props} />;
      case 'Grid': return <Grid {...props} />;
      case 'Binary': return <Binary {...props} />;
      case 'Calculator': return <Calculator {...props} />;
      case 'Database': return <Database {...props} />;
      case 'Rocket': return <Rocket {...props} />;
      default: return <BookOpen {...props} />;
    }
  };

  // Task filter matcher
  const matchesFilter = (task: Task) => {
    const isCompleted = completedTaskIds.has(task.id);
    const isBookmarked = bookmarkedTaskIds.has(task.id);
    const hasNote = Boolean(taskNotes[task.id]?.trim());

    if (filterStatus === 'incomplete' && isCompleted) return false;
    if (filterStatus === 'completed' && !isCompleted) return false;
    if (filterStatus === 'bookmarked' && !isBookmarked) return false;
    if (filterStatus === 'hasNotes' && !hasNote) return false;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const inTitle = task.title.toLowerCase().includes(q);
      const inTags = task.tags?.some(t => t.toLowerCase().includes(q));
      const inNote = taskNotes[task.id]?.toLowerCase().includes(q);
      return inTitle || Boolean(inTags) || Boolean(inNote);
    }

    return true;
  };

  const filteredModules = modules.filter(m => {
    if (selectedModuleId !== 'all' && m.id !== selectedModuleId) {
      return false;
    }

    if (!searchQuery.trim() && filterStatus === 'all') {
      return true;
    }

    // Check if module has any matching tasks
    return m.sections.some(sec => 
      sec.topics.some(top => 
        top.tasks.some(t => matchesFilter(t))
      )
    );
  });

  if (filteredModules.length === 0) {
    return (
      <div className="bg-[#0e121a] border border-[#1c2433] rounded-2xl p-12 text-center my-6">
        <Clock className="w-12 h-12 text-slate-500 mx-auto mb-3 animate-bounce" />
        <h3 className="text-base font-bold text-slate-200 mb-1">No matching syllabus topics found</h3>
        <p className="text-xs text-slate-400 max-w-md mx-auto">
          Try clearing your search query or switching filters to view all 14 engineering modules.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4 my-6">
      {filteredModules.map((module) => {
        const isCollapsed = collapsedModules.has(module.id) && !searchQuery.trim();
        const progress = getModuleProgress(module.id);

        return (
          <div
            key={module.id}
            className={`bg-[#0e121a] border rounded-2xl overflow-hidden transition-all duration-200 ${
              progress.percentage === 100
                ? 'border-emerald-500/40 shadow-lg shadow-emerald-500/5'
                : 'border-[#1c2433] hover:border-violet-500/40'
            }`}
          >
            {/* Module Accordion Header */}
            <div
              onClick={() => toggleModuleCollapse(module.id)}
              className="p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer select-none bg-gradient-to-r from-[#0e121a] via-[#151b26] to-[#0e121a] hover:bg-[#151b26] transition-colors"
            >
              
              {/* Left: Module Number, Icon, Title */}
              <div className="flex items-start sm:items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#07090e] border border-[#1c2433] flex items-center justify-center text-violet-400 shrink-0 shadow-inner">
                  {renderModuleIcon(module.iconName)}
                </div>

                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[11px] font-mono font-bold text-violet-300 uppercase tracking-wider bg-violet-500/10 px-2 py-0.5 rounded-md border border-violet-500/20">
                      Module {module.moduleNumber}
                    </span>
                    <span className="text-xs font-semibold text-slate-400 bg-[#151b26] px-2 py-0.5 rounded-md border border-[#1c2433]">
                      {module.badge}
                    </span>
                    <span className="text-[11px] text-slate-400 font-mono">
                      ~{module.estimatedHours} hrs
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-100 mt-1 tracking-tight">
                    {module.title}
                  </h3>
                  <p className="text-xs text-slate-400 line-clamp-1 mt-0.5">
                    {module.subtitle}
                  </p>
                </div>
              </div>

              {/* Right: Module Progress Bar & Collapse Chevron */}
              <div className="flex items-center gap-4 justify-between md:justify-end border-t md:border-t-0 pt-3 md:pt-0 border-[#1c2433]">
                <div className="min-w-[140px] text-right">
                  <div className="flex justify-between items-center text-xs mb-1 font-mono">
                    <span className="text-slate-400 text-[11px]">Completion</span>
                    <span className="text-violet-400 font-bold">{progress.percentage}%</span>
                  </div>
                  <div className="w-full bg-[#07090e] rounded-full h-1.5 overflow-hidden border border-[#1c2433]">
                    <div
                      className="bg-gradient-to-r from-violet-500 to-indigo-500 h-1.5 rounded-full transition-all duration-300"
                      style={{ width: `${progress.percentage}%` }}
                    />
                  </div>
                  <div className="text-[10px] text-slate-400 font-mono mt-1">
                    {progress.completed} / {progress.total} topics
                  </div>
                </div>

                <button
                  className="p-1.5 text-slate-400 hover:text-white rounded-lg bg-[#07090e] border border-[#1c2433]"
                  aria-label="Toggle module"
                >
                  {isCollapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                </button>
              </div>

            </div>

            {/* Module Accordion Body */}
            {!isCollapsed && (
              <div className="p-4 sm:p-5 border-t border-[#1c2433] bg-[#07090e]/60 space-y-6">
                {module.sections.map((section) => (
                  <div key={section.id} className="space-y-3">
                    
                    {/* Section Header */}
                    <div className="flex items-center justify-between border-b border-[#1c2433] pb-2">
                      <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider font-mono flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
                        {section.title}
                      </h4>
                    </div>

                    {/* Section Topics */}
                    <div className="space-y-4 pl-2">
                      {section.topics.map((topic) => {
                        const matchingTasks = topic.tasks.filter(matchesFilter);
                        if (matchingTasks.length === 0) return null;

                        return (
                          <div key={topic.id} className="space-y-2">
                            <h5 className="text-xs font-semibold text-slate-400 font-sans italic">
                              {topic.title}
                            </h5>

                            {/* Micro-Tasks Checklist */}
                            <div className="grid grid-cols-1 gap-2">
                              {matchingTasks.map((task) => {
                                const isCompleted = completedTaskIds.has(task.id);
                                const isBookmarked = bookmarkedTaskIds.has(task.id);
                                const noteContent = taskNotes[task.id];

                                return (
                                  <div
                                    key={task.id}
                                    className={`group flex items-start justify-between gap-3 p-3 rounded-xl border transition-all ${
                                      isCompleted
                                        ? 'bg-emerald-950/20 border-emerald-500/20 text-slate-300'
                                        : 'bg-[#0e121a] border-[#1c2433] hover:border-violet-500/30 text-slate-200'
                                    }`}
                                  >
                                    
                                    {/* Left: Custom Checkbox & Task Title */}
                                    <div className="flex items-start gap-3 flex-1 min-w-0">
                                      <button
                                        onClick={() => toggleTaskCompletion(
                                          task.id,
                                          task.title,
                                          section.id,
                                          section.title,
                                          module.id,
                                          module.title
                                        )}
                                        className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-all ${
                                          isCompleted
                                            ? 'bg-emerald-500 border-emerald-400 text-slate-950 shadow-sm shadow-emerald-500/30'
                                            : 'bg-[#07090e] border-slate-600 group-hover:border-violet-400 text-transparent'
                                        }`}
                                      >
                                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                                      </button>

                                      <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2 flex-wrap">
                                          <span
                                            onClick={() => toggleTaskCompletion(
                                              task.id,
                                              task.title,
                                              section.id,
                                              section.title,
                                              module.id,
                                              module.title
                                            )}
                                            className={`text-xs sm:text-sm leading-relaxed cursor-pointer font-sans select-none ${
                                              isCompleted
                                                ? 'line-through text-slate-400 font-normal'
                                                : 'font-medium text-slate-100 hover:text-violet-300'
                                            }`}
                                          >
                                            {task.title}
                                          </span>

                                          {/* Tags */}
                                          {task.tags?.map((tag) => (
                                            <span
                                              key={tag}
                                              className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-[#151b26] text-slate-400 border border-[#1c2433]"
                                            >
                                              #{tag}
                                            </span>
                                          ))}
                                        </div>

                                        {/* Note Preview if exists */}
                                        {noteContent && (
                                          <div 
                                            onClick={() => onOpenNoteModal(task.id, task.title)}
                                            className="mt-1.5 text-[11px] text-violet-300 bg-violet-950/30 border border-violet-500/20 rounded-lg p-2 font-mono flex items-center gap-2 cursor-pointer hover:border-violet-400/50 transition-colors"
                                          >
                                            <FileText className="w-3.5 h-3.5 text-violet-400 shrink-0" />
                                            <span className="line-clamp-1 flex-1">{noteContent}</span>
                                          </div>
                                        )}
                                      </div>
                                    </div>

                                    {/* Right: Task Action Buttons (Bookmark & Note) */}
                                    <div className="flex items-center gap-1 shrink-0">
                                      <button
                                        onClick={() => toggleBookmark(task.id)}
                                        title={isBookmarked ? 'Remove Bookmark' : 'Bookmark Topic'}
                                        className={`p-1.5 rounded-lg border transition-all ${
                                          isBookmarked
                                            ? 'bg-yellow-500/10 border-yellow-500/30 text-yellow-400'
                                            : 'bg-transparent border-transparent text-slate-400 hover:text-slate-200 hover:bg-[#151b26]'
                                        }`}
                                      >
                                        <Star className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-yellow-400' : ''}`} />
                                      </button>

                                      <button
                                        onClick={() => onOpenNoteModal(task.id, task.title)}
                                        title={noteContent ? 'Edit Study Notes' : 'Add Study Notes'}
                                        className={`p-1.5 rounded-lg border transition-all ${
                                          noteContent
                                            ? 'bg-violet-500/10 border-violet-500/30 text-violet-300'
                                            : 'bg-transparent border-transparent text-slate-400 hover:text-slate-200 hover:bg-[#151b26]'
                                        }`}
                                      >
                                        <FileText className="w-3.5 h-3.5" />
                                      </button>
                                    </div>

                                  </div>
                                );
                              })}
                            </div>

                          </div>
                        );
                      })}
                    </div>

                  </div>
                ))}
              </div>
            )}

          </div>
        );
      })}
    </div>
  );
};
