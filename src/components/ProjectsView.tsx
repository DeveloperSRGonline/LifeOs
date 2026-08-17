import React, { useState, useEffect, useRef } from 'react';
import { 
  FolderKanban, 
  Plus, 
  Video, 
  FileText, 
  Trash2, 
  Edit3, 
  Search, 
  Code, 
  Heading1, 
  List, 
  ListOrdered, 
  BookOpen, 
  ChevronRight, 
  ChevronDown,
  Sparkles,
  Check,
  X
} from 'lucide-react';
import { LifeProject, LectureNote } from '../types';

const STORAGE_KEY_PROJECTS = 'lifeos_projects_v1';

const sampleProjects: LifeProject[] = [
  {
    id: 'proj-1',
    title: 'Full-Stack Engineering & System Design',
    description: 'Lecture notes, architecture principles, and building real-world projects.',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    lectures: [
      {
        id: 'lec-1',
        projectId: 'proj-1',
        title: 'Lecture 1: Distributed Cache & Redis In-Depth',
        topic: 'System Design & Caching',
        content: `# Key Learnings from Lecture 1

## Core Concepts
- Eviction Policies: LRU (Least Recently Used) vs LFU (Least Frequently Used)
- Write-through cache vs Write-back cache latency tradeoffs

## Implementation Notes
- Use Redis Pub/Sub for real-time invalidation across microservices

## Code Snippet Example
\`\`\`js
const redis = require('redis');
const client = redis.createClient();
await client.set('user:101', JSON.stringify(userData), 'EX', 3600);
\`\`\`

- Bulleted Takeaway: Always set explicit TTL (Time-To-Live) to prevent memory leaks in production servers.`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
    ]
  }
];

export const ProjectsView: React.FC = () => {
  const [projects, setProjects] = useState<LifeProject[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_PROJECTS);
      return saved ? JSON.parse(saved) : sampleProjects;
    } catch {
      return sampleProjects;
    }
  });

  const [selectedProjectId, setSelectedProjectId] = useState<string>(() => {
    return projects[0]?.id || '';
  });

  const [selectedLectureId, setSelectedLectureId] = useState<string | null>(null);

  // New project modal state
  const [showAddProject, setShowAddProject] = useState(false);
  const [newProjTitle, setNewProjTitle] = useState('');
  const [newProjDesc, setNewProjDesc] = useState('');

  // New lecture state
  const [showAddLecture, setShowAddLecture] = useState(false);
  const [newLecTitle, setNewLecTitle] = useState('');
  const [newLecTopic, setNewLecTopic] = useState('');

  // Search filter
  const [searchQuery, setSearchQuery] = useState('');

  // Lecture Note Editor state
  const [editTitle, setEditTitle] = useState('');
  const [editTopic, setEditTopic] = useState('');
  const [editContent, setEditContent] = useState('');
  const [isSaved, setIsSaved] = useState(false);

  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_PROJECTS, JSON.stringify(projects));
  }, [projects]);

  const activeProject = projects.find(p => p.id === selectedProjectId) || projects[0];

  const activeLecture = activeProject?.lectures.find(l => l.id === selectedLectureId) || null;

  // When active lecture changes, sync editor local state
  useEffect(() => {
    if (activeLecture) {
      setEditTitle(activeLecture.title);
      setEditTopic(activeLecture.topic);
      setEditContent(activeLecture.content);
    } else {
      setEditTitle('');
      setEditTopic('');
      setEditContent('');
    }
  }, [selectedLectureId, activeProject]);

  // Handle adding project
  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProjTitle.trim()) return;

    const newProj: LifeProject = {
      id: `proj-${Date.now()}`,
      title: newProjTitle.trim(),
      description: newProjDesc.trim(),
      lectures: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setProjects(prev => [newProj, ...prev]);
    setSelectedProjectId(newProj.id);
    setNewProjTitle('');
    setNewProjDesc('');
    setShowAddProject(false);
  };

  // Handle deleting project
  const handleDeleteProject = (projId: string) => {
    if (confirm('Are you sure you want to delete this project and all its lecture notes?')) {
      setProjects(prev => prev.filter(p => p.id !== projId));
      if (selectedProjectId === projId) {
        const remaining = projects.filter(p => p.id !== projId);
        setSelectedProjectId(remaining[0]?.id || '');
        setSelectedLectureId(null);
      }
    }
  };

  // Handle adding lecture
  const handleCreateLecture = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLecTitle.trim() || !activeProject) return;

    const newLec: LectureNote = {
      id: `lec-${Date.now()}`,
      projectId: activeProject.id,
      title: newLecTitle.trim(),
      topic: newLecTopic.trim() || 'General Takeaways',
      content: `# ${newLecTitle.trim()}\n\n## Topic: ${newLecTopic.trim() || 'General'}\n\n- Key Point 1\n- Key Point 2\n\n\`\`\`js\n// Write code snippet here\n\`\`\``,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setProjects(prev => prev.map(p => {
      if (p.id === activeProject.id) {
        return {
          ...p,
          lectures: [newLec, ...p.lectures],
          updatedAt: new Date().toISOString(),
        };
      }
      return p;
    }));

    setSelectedLectureId(newLec.id);
    setNewLecTitle('');
    setNewLecTopic('');
    setShowAddLecture(false);
  };

  // Handle deleting lecture
  const handleDeleteLecture = (lecId: string) => {
    if (!activeProject) return;
    setProjects(prev => prev.map(p => {
      if (p.id === activeProject.id) {
        return {
          ...p,
          lectures: p.lectures.filter(l => l.id !== lecId),
          updatedAt: new Date().toISOString(),
        };
      }
      return p;
    }));
    if (selectedLectureId === lecId) {
      setSelectedLectureId(null);
    }
  };

  // Auto-save lecture edits
  const handleSaveLectureEdits = () => {
    if (!activeProject || !selectedLectureId) return;

    setProjects(prev => prev.map(p => {
      if (p.id === activeProject.id) {
        return {
          ...p,
          lectures: p.lectures.map(l => {
            if (l.id === selectedLectureId) {
              return {
                ...l,
                title: editTitle || l.title,
                topic: editTopic || l.topic,
                content: editContent,
                updatedAt: new Date().toISOString(),
              };
            }
            return l;
          })
        };
      }
      return p;
    }));

    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  // Simple Formatting Helpers (Heading, Bullets, Code Block)
  const insertFormatting = (prefix: string, suffix: string = '') => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = editContent.substring(start, end);
    const replacement = `${prefix}${selectedText || 'Text'}${suffix}`;

    const newText = editContent.substring(0, start) + replacement + editContent.substring(end);
    setEditContent(newText);

    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + prefix.length, start + prefix.length + (selectedText.length || 4));
    }, 50);
  };

  // Filtered lectures for active project
  const filteredLectures = activeProject?.lectures.filter(l => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return l.title.toLowerCase().includes(q) || l.topic.toLowerCase().includes(q) || l.content.toLowerCase().includes(q);
  }) || [];

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-[#0e121a] border border-[#1c2433] p-5 rounded-2xl shadow-xl">
        <div>
          <h1 className="text-lg font-bold text-slate-100 flex items-center gap-2.5 font-sans">
            <div className="w-8 h-8 rounded-lg bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400">
              <FolderKanban className="w-4 h-4" />
            </div>
            Project Lecture Notes & Topic Learning
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Organize lectures under projects, write clean notes, headings, bullet lists, code snippets & thought process.
          </p>
        </div>

        <button
          onClick={() => setShowAddProject(true)}
          className="px-4 py-2 bg-violet-600 hover:bg-violet-500 text-white rounded-xl text-xs font-mono font-bold shadow-lg shadow-violet-600/30 flex items-center gap-2 transition-all shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>New Project</span>
        </button>
      </div>

      {/* Main Layout: Left Projects / Lectures List - Right Text Editor */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Project Tabs & Lecture Cards (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          
          {/* Projects Selector Dropdown / Pills */}
          <div className="bg-[#0e121a] border border-[#1c2433] rounded-2xl p-4 shadow-xl space-y-3">
            <label className="text-[11px] font-mono text-slate-400 font-bold uppercase tracking-wider block">
              Select Project
            </label>
            <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
              {projects.map(proj => {
                const isSelected = proj.id === activeProject?.id;
                return (
                  <div
                    key={proj.id}
                    onClick={() => {
                      setSelectedProjectId(proj.id);
                      setSelectedLectureId(proj.lectures[0]?.id || null);
                    }}
                    className={`p-2.5 rounded-xl border text-xs font-semibold flex items-center justify-between cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-violet-600/15 border-violet-500/40 text-violet-300 shadow-sm'
                        : 'bg-[#151b26] border-[#1c2433] text-slate-400 hover:text-slate-200 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <FolderKanban className={`w-3.5 h-3.5 shrink-0 ${isSelected ? 'text-violet-400' : 'text-slate-500'}`} />
                      <span className="truncate">{proj.title}</span>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#07090e] border border-[#1c2433] text-slate-500">
                        {proj.lectures.length} lec
                      </span>
                      {projects.length > 1 && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteProject(proj.id);
                          }}
                          className="text-slate-500 hover:text-rose-400 p-0.5"
                          title="Delete Project"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Lectures Header & Search for Active Project */}
          <div className="bg-[#0e121a] border border-[#1c2433] rounded-2xl p-4 shadow-xl space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold font-mono text-slate-200 flex items-center gap-2">
                <Video className="w-4 h-4 text-violet-400" />
                Lectures ({filteredLectures.length})
              </span>
              <button
                onClick={() => setShowAddLecture(true)}
                className="px-2.5 py-1 bg-[#151b26] hover:bg-[#1c2433] border border-[#1c2433] text-violet-300 rounded-lg text-xs font-mono flex items-center gap-1 transition-all"
              >
                <Plus className="w-3.5 h-3.5 text-violet-400" />
                <span>Add Lecture</span>
              </button>
            </div>

            {/* Lecture Search Input */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-2.5" />
              <input
                type="text"
                placeholder="Search lectures & topics..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#07090e] border border-[#1c2433] focus:border-violet-500 rounded-xl pl-8 pr-3 py-1.5 text-xs font-mono text-slate-200 placeholder-slate-600 outline-none"
              />
            </div>

            {/* Lectures Cards List */}
            <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1">
              {filteredLectures.length === 0 ? (
                <div className="text-center py-6 text-slate-500 text-xs font-mono border border-dashed border-[#1c2433] rounded-xl">
                  No lectures found. Click "Add Lecture" above to create one.
                </div>
              ) : (
                filteredLectures.map(lec => {
                  const isSelected = lec.id === selectedLectureId;
                  return (
                    <div
                      key={lec.id}
                      onClick={() => setSelectedLectureId(lec.id)}
                      className={`p-3 rounded-xl border text-xs cursor-pointer transition-all space-y-1.5 ${
                        isSelected
                          ? 'bg-violet-600/10 border-violet-500/50 text-slate-100 shadow-md'
                          : 'bg-[#151b26] border-[#1c2433] text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-semibold line-clamp-1 flex-1 font-sans">{lec.title}</span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteLecture(lec.id);
                          }}
                          className="text-slate-500 hover:text-rose-400 p-0.5 shrink-0"
                          title="Delete Lecture"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
                        <span className="bg-[#07090e] px-2 py-0.5 rounded border border-[#1c2433] text-violet-400 font-bold truncate max-w-[150px]">
                          {lec.topic}
                        </span>
                        <span>{new Date(lec.updatedAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

        </div>

        {/* Right Column: Clean Simple Text Writer & Editor (8 cols) */}
        <div className="lg:col-span-8">
          {activeLecture ? (
            <div className="bg-[#0e121a] border border-[#1c2433] rounded-2xl p-6 shadow-xl space-y-4 min-h-[560px] flex flex-col justify-between">
              
              <div className="space-y-4">
                {/* Title & Topic Editing Inputs */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 border-b border-[#1c2433] pb-4">
                  <div className="sm:col-span-2 space-y-1">
                    <label className="text-[10px] font-mono text-slate-500 block">Lecture Title</label>
                    <input
                      type="text"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      placeholder="e.g. Lecture 4: Database Indexing B-Trees"
                      className="w-full bg-[#151b26] border border-[#1c2433] focus:border-violet-500 text-sm font-bold text-slate-100 px-3 py-1.5 rounded-xl outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono text-slate-500 block">Topic / Subject</label>
                    <input
                      type="text"
                      value={editTopic}
                      onChange={(e) => setEditTopic(e.target.value)}
                      placeholder="e.g. DBMS & SQL"
                      className="w-full bg-[#151b26] border border-[#1c2433] focus:border-violet-500 text-xs font-mono text-slate-200 px-3 py-1.5 rounded-xl outline-none"
                    />
                  </div>
                </div>

                {/* Text Formatting Toolbar (Headings, Bullet List, Code Snippet) */}
                <div className="flex items-center gap-1.5 p-2 bg-[#151b26] border border-[#1c2433] rounded-xl flex-wrap">
                  <span className="text-[10px] font-mono text-slate-500 px-2 border-r border-[#1c2433]">Format:</span>
                  
                  <button
                    type="button"
                    onClick={() => insertFormatting('# ', '')}
                    className="p-1.5 text-slate-400 hover:text-white hover:bg-[#0e121a] rounded-lg text-xs flex items-center gap-1 font-mono"
                    title="Heading 1"
                  >
                    <Heading1 className="w-3.5 h-3.5 text-violet-400" />
                    <span className="text-[11px]">H1</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => insertFormatting('## ', '')}
                    className="p-1.5 text-slate-400 hover:text-white hover:bg-[#0e121a] rounded-lg text-xs flex items-center gap-1 font-mono"
                    title="Heading 2"
                  >
                    <Heading1 className="w-3.5 h-3.5 text-indigo-400" />
                    <span className="text-[11px]">H2</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => insertFormatting('- ', '')}
                    className="p-1.5 text-slate-400 hover:text-white hover:bg-[#0e121a] rounded-lg text-xs flex items-center gap-1 font-mono"
                    title="Bulleted List"
                  >
                    <List className="w-3.5 h-3.5 text-amber-400" />
                    <span className="text-[11px]">Bullet</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => insertFormatting('1. ', '')}
                    className="p-1.5 text-slate-400 hover:text-white hover:bg-[#0e121a] rounded-lg text-xs flex items-center gap-1 font-mono"
                    title="Numbered List"
                  >
                    <ListOrdered className="w-3.5 h-3.5 text-teal-400" />
                    <span className="text-[11px]">Number</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => insertFormatting('```js\n', '\n```')}
                    className="p-1.5 text-slate-400 hover:text-white hover:bg-[#0e121a] rounded-lg text-xs flex items-center gap-1 font-mono"
                    title="Code Block"
                  >
                    <Code className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-[11px]">Code Snippet</span>
                  </button>
                </div>

                {/* Main Clean Text Area */}
                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-slate-500 block">
                    Lecture Notes & Thought Process Content:
                  </label>
                  <textarea
                    ref={textareaRef}
                    rows={15}
                    value={editContent}
                    onChange={(e) => setEditContent(e.target.value)}
                    placeholder="Write what you learned in this lecture... Use headings (#), bullet points (-), or code snippets (```js)..."
                    className="w-full bg-[#07090e] border border-[#1c2433] focus:border-violet-500 text-xs font-mono text-slate-200 p-4 rounded-xl outline-none leading-relaxed placeholder-slate-600 resize-none font-mono"
                  />
                </div>
              </div>

              {/* Editor Footer Actions */}
              <div className="flex items-center justify-between border-t border-[#1c2433] pt-4 font-mono text-xs">
                <div className="text-slate-500 text-[11px]">
                  Last updated: {new Date(activeLecture.updatedAt).toLocaleString()}
                </div>

                <div className="flex items-center gap-3">
                  {isSaved && (
                    <span className="text-emerald-400 font-bold flex items-center gap-1 text-[11px] animate-in fade-in">
                      <Check className="w-3.5 h-3.5" /> Saved!
                    </span>
                  )}

                  <button
                    onClick={handleSaveLectureEdits}
                    className="px-5 py-2 bg-violet-600 hover:bg-violet-500 text-white rounded-xl font-bold shadow-lg shadow-violet-600/30 flex items-center gap-2 transition-all"
                  >
                    <FileText className="w-4 h-4" />
                    <span>Save Lecture Notes</span>
                  </button>
                </div>
              </div>

            </div>
          ) : (
            <div className="bg-[#0e121a] border border-[#1c2433] rounded-2xl p-12 text-center text-slate-500 font-mono text-xs min-h-[500px] flex flex-col items-center justify-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400">
                <Video className="w-6 h-6" />
              </div>
              <p className="text-slate-300 font-bold font-sans">No Lecture Selected</p>
              <p className="max-w-sm text-[11px] text-slate-400">
                Select a lecture from the left sidebar or click "Add Lecture" to start documenting your lecture notes & thought process.
              </p>
            </div>
          )}
        </div>

      </div>

      {/* Modal: New Project */}
      {showAddProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
          <div className="bg-[#0e121a] border border-[#1c2433] rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-[#1c2433] pb-3">
              <h3 className="text-sm font-bold text-slate-100 font-sans flex items-center gap-2">
                <FolderKanban className="w-4 h-4 text-violet-400" />
                Create New Learning Project
              </h3>
              <button onClick={() => setShowAddProject(false)} className="p-1 text-slate-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateProject} className="space-y-3 font-mono text-xs">
              <div>
                <label className="text-slate-400 block mb-1">Project Name</label>
                <input
                  type="text"
                  required
                  value={newProjTitle}
                  onChange={(e) => setNewProjTitle(e.target.value)}
                  placeholder="e.g. AI & Machine Learning Course"
                  className="w-full bg-[#07090e] border border-[#1c2433] rounded-xl p-2.5 text-slate-200 outline-none focus:border-violet-500"
                />
              </div>

              <div>
                <label className="text-slate-400 block mb-1">Description (Optional)</label>
                <textarea
                  rows={3}
                  value={newProjDesc}
                  onChange={(e) => setNewProjDesc(e.target.value)}
                  placeholder="Short description of this project or course..."
                  className="w-full bg-[#07090e] border border-[#1c2433] rounded-xl p-2.5 text-slate-200 outline-none focus:border-violet-500 resize-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#1c2433]">
                <button
                  type="button"
                  onClick={() => setShowAddProject(false)}
                  className="px-3 py-1.5 bg-[#151b26] text-slate-400 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-violet-600 hover:bg-violet-500 text-white font-bold rounded-xl shadow-md"
                >
                  Create Project
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: New Lecture */}
      {showAddLecture && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
          <div className="bg-[#0e121a] border border-[#1c2433] rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-[#1c2433] pb-3">
              <h3 className="text-sm font-bold text-slate-100 font-sans flex items-center gap-2">
                <Video className="w-4 h-4 text-violet-400" />
                Add Lecture Note under "{activeProject?.title}"
              </h3>
              <button onClick={() => setShowAddLecture(false)} className="p-1 text-slate-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateLecture} className="space-y-3 font-mono text-xs">
              <div>
                <label className="text-slate-400 block mb-1">Lecture Title</label>
                <input
                  type="text"
                  required
                  value={newLecTitle}
                  onChange={(e) => setNewLecTitle(e.target.value)}
                  placeholder="e.g. Lecture 3: React Server Components"
                  className="w-full bg-[#07090e] border border-[#1c2433] rounded-xl p-2.5 text-slate-200 outline-none focus:border-violet-500"
                />
              </div>

              <div>
                <label className="text-slate-400 block mb-1">Topic / Subject</label>
                <input
                  type="text"
                  value={newLecTopic}
                  onChange={(e) => setNewLecTopic(e.target.value)}
                  placeholder="e.g. Web Development"
                  className="w-full bg-[#07090e] border border-[#1c2433] rounded-xl p-2.5 text-slate-200 outline-none focus:border-violet-500"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#1c2433]">
                <button
                  type="button"
                  onClick={() => setShowAddLecture(false)}
                  className="px-3 py-1.5 bg-[#151b26] text-slate-400 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-violet-600 hover:bg-violet-500 text-white font-bold rounded-xl shadow-md"
                >
                  Add Lecture Note
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
