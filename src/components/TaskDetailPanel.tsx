import React, { useState } from 'react';
import { X, Calendar, Tag, AlertCircle, CheckCircle2, Circle, Trash2, FileText, Brain, Sparkles } from 'lucide-react';
import { useTasks } from '../context/TasksContext';
import { LifeTask, TaskPriority, TaskStatus } from '../types';

interface TaskDetailPanelProps {
  task: LifeTask | null;
  onClose: () => void;
}

export const TaskDetailPanel: React.FC<TaskDetailPanelProps> = ({ task, onClose }) => {
  if (!task) return null;

  const { updateTask, deleteTask, completeTask, lists, tags } = useTasks();
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description || '');

  const handleTitleBlur = () => {
    if (title.trim() && title !== task.title) {
      updateTask(task.id, { title: title.trim() });
    }
  };

  const handleDescBlur = () => {
    if (description !== task.description) {
      updateTask(task.id, { description });
    }
  };

  const isDone = task.status === 'done';

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full sm:w-96 bg-[#0e121a] border-l border-[#1c2433] shadow-2xl flex flex-col animate-in slide-in-from-right duration-200">
      {/* Header Controls */}
      <div className="p-4 border-b border-[#1c2433] flex items-center justify-between bg-[#151b26]/50">
        <div className="flex items-center gap-2">
          <button
            onClick={() => completeTask(task.id)}
            className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#07090e] border border-[#1c2433] text-xs font-mono font-semibold transition-all hover:border-emerald-500/40"
          >
            {isDone ? (
              <>
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400">Completed</span>
              </>
            ) : (
              <>
                <Circle className="w-3.5 h-3.5 text-slate-400" />
                <span className="text-slate-300">Mark Complete</span>
              </>
            )}
          </button>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => {
              deleteTask(task.id);
              onClose();
            }}
            className="p-2 text-slate-500 hover:text-rose-400 rounded-lg hover:bg-[#151b26] transition-colors"
            title="Delete Task"
          >
            <Trash2 className="w-4 h-4" />
          </button>
          <button
            onClick={onClose}
            className="p-2 text-slate-500 hover:text-slate-200 rounded-lg hover:bg-[#151b26] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Body Content */}
      <div className="flex-1 overflow-y-auto p-5 space-y-5">
        
        {/* Title Input */}
        <div>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onBlur={handleTitleBlur}
            className="w-full bg-transparent text-base font-bold text-slate-100 border-b border-transparent focus:border-violet-500/50 focus:outline-none py-1 font-sans"
          />
        </div>

        {/* Priority & Status Controls */}
        <div className="grid grid-cols-2 gap-3 bg-[#07090e] p-3 rounded-xl border border-[#1c2433]">
          <div>
            <label className="text-[10px] font-mono text-slate-500 block mb-1">Priority</label>
            <select
              value={task.priority}
              onChange={(e) => updateTask(task.id, { priority: e.target.value as TaskPriority })}
              className="w-full bg-[#151b26] border border-[#1c2433] rounded-lg px-2 py-1 text-xs font-mono text-slate-200 focus:outline-none"
            >
              <option value="P1">P1 (Urgent)</option>
              <option value="P2">P2 (High)</option>
              <option value="P3">P3 (Medium)</option>
              <option value="P4">P4 (Low)</option>
            </select>
          </div>

          <div>
            <label className="text-[10px] font-mono text-slate-500 block mb-1">Status</label>
            <select
              value={task.status}
              onChange={(e) => updateTask(task.id, { status: e.target.value as TaskStatus })}
              className="w-full bg-[#151b26] border border-[#1c2433] rounded-lg px-2 py-1 text-xs font-mono text-slate-200 focus:outline-none"
            >
              <option value="todo">To Do</option>
              <option value="in_progress">In Progress</option>
              <option value="done">Done</option>
              <option value="wont_do">Won't Do</option>
            </select>
          </div>
        </div>

        {/* Due Date */}
        <div className="space-y-1">
          <label className="text-[10px] font-mono text-slate-500 flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            Due Date
          </label>
          <input
            type="date"
            value={task.dueDate || ''}
            onChange={(e) => updateTask(task.id, { dueDate: e.target.value })}
            className="w-full bg-[#151b26] border border-[#1c2433] rounded-xl px-3 py-2 text-xs font-mono text-slate-200 focus:outline-none focus:border-violet-500/40"
          />
        </div>

        {/* List Assignment */}
        <div className="space-y-1">
          <label className="text-[10px] font-mono text-slate-500 block">Kanban List / Board</label>
          <select
            value={task.listId || ''}
            onChange={(e) => updateTask(task.id, { listId: e.target.value || null })}
            className="w-full bg-[#151b26] border border-[#1c2433] rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none"
          >
            <option value="">Inbox (Unsorted)</option>
            {lists.map(l => (
              <option key={l.id} value={l.id}>{l.name}</option>
            ))}
          </select>
        </div>

        {/* Description Textarea */}
        <div className="space-y-1">
          <label className="text-[10px] font-mono text-slate-500 flex items-center gap-1">
            <FileText className="w-3 h-3" />
            Description & Notes
          </label>
          <textarea
            rows={5}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            onBlur={handleDescBlur}
            placeholder="Add markdown or notes for this task..."
            className="w-full bg-[#151b26] border border-[#1c2433] rounded-xl p-3 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-violet-500/40 font-mono resize-none"
          />
        </div>

        {/* Mindset Reflection display */}
        {task.mindset && (
          <div className="bg-[#07090e] border border-violet-500/30 p-3 rounded-xl space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-violet-300">
              <Brain className="w-4 h-4 text-violet-400" />
              Mindset & Thought Process
            </div>
            <div className="text-[11px] font-mono text-slate-300 capitalize">
              <span className="text-slate-500">Mindset:</span> {task.mindset}
            </div>
            {task.mindsetText && (
              <div className="text-xs font-mono text-slate-200 bg-[#151b26] p-2.5 rounded-lg border border-[#1c2433] leading-relaxed italic">
                "{task.mindsetText}"
              </div>
            )}
          </div>
        )}

        {/* Metadata Footer */}
        <div className="pt-4 border-t border-[#1c2433] text-[10px] font-mono text-slate-500 space-y-1">
          <div>Created: {new Date(task.createdAt).toLocaleString()}</div>
          <div>Updated: {new Date(task.updatedAt).toLocaleString()}</div>
        </div>

      </div>
    </div>
  );
};
