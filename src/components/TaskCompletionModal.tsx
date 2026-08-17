import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, Brain, Sparkles, Target, Lightbulb, Zap, Rocket, ShieldCheck } from 'lucide-react';
import { LifeTask } from '../types';

interface TaskCompletionModalProps {
  task: LifeTask | null;
  onClose: () => void;
  onConfirmComplete: (taskId: string, mindset: string, mindsetText: string) => void;
}

const MINDSET_OPTIONS = [
  { id: 'focused', label: 'Deep Focus & Flow', icon: Target, color: 'text-violet-400 border-violet-500/30 bg-violet-500/10' },
  { id: 'creative', label: 'Problem Solver & Creative', icon: Lightbulb, color: 'text-amber-400 border-amber-500/30 bg-amber-500/10' },
  { id: 'relentless', label: 'Relentless Execution', icon: Zap, color: 'text-cyan-400 border-cyan-500/30 bg-cyan-500/10' },
  { id: 'growth', label: 'Learned Something New', icon: Rocket, color: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10' },
  { id: 'disciplined', label: 'Consistent & Disciplined', icon: ShieldCheck, color: 'text-indigo-400 border-indigo-500/30 bg-indigo-500/10' },
];

export const TaskCompletionModal: React.FC<TaskCompletionModalProps> = ({
  task,
  onClose,
  onConfirmComplete,
}) => {
  const [selectedMindset, setSelectedMindset] = useState('focused');
  const [mindsetText, setMindsetText] = useState('');

  useEffect(() => {
    if (task) {
      setSelectedMindset(task.mindset || 'focused');
      setMindsetText(task.mindsetText || '');
    }
  }, [task]);

  if (!task) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onConfirmComplete(task.id, selectedMindset, mindsetText);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-in fade-in duration-200">
      <div className="bg-[#0e121a] border border-[#1c2433] rounded-2xl p-6 max-w-lg w-full shadow-2xl space-y-5">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#1c2433] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500/20 to-teal-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shadow-lg shadow-emerald-500/10">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5 text-[11px] font-mono text-emerald-400 font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" /> Task Completion Reflection
              </div>
              <h3 className="text-base font-bold text-slate-100 font-sans line-clamp-1">
                {task.title}
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg bg-[#07090e] border border-[#1c2433] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Content */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Mindset Selector */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5 font-sans">
              <Brain className="w-4 h-4 text-violet-400" />
              What was your mindset or state of mind during this task?
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {MINDSET_OPTIONS.map(opt => {
                const Icon = opt.icon;
                const isSelected = selectedMindset === opt.id;
                return (
                  <button
                    type="button"
                    key={opt.id}
                    onClick={() => setSelectedMindset(opt.id)}
                    className={`p-2.5 rounded-xl border text-xs font-medium flex items-center gap-2.5 transition-all text-left ${
                      isSelected
                        ? opt.color + ' ring-1 ring-violet-500/50 shadow-md'
                        : 'bg-[#151b26] border-[#1c2433] text-slate-400 hover:text-slate-200 hover:border-slate-700'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="truncate">{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Thought Process / Reflection Field */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5 font-sans">
              <Sparkles className="w-4 h-4 text-amber-400" />
              Thought Process & Key Takeaways (Optional)
            </label>
            <textarea
              rows={4}
              value={mindsetText}
              onChange={(e) => setMindsetText(e.target.value)}
              placeholder="What was your thought process? Key breakthroughs, obstacles overcome, or reflections after completing this task..."
              className="w-full bg-[#07090e] border border-[#1c2433] focus:border-violet-500 text-xs font-mono text-slate-200 p-3 rounded-xl outline-none leading-relaxed placeholder-slate-600 resize-none transition-colors"
            />
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-[#1c2433] font-mono">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-slate-400 hover:text-white bg-[#151b26] rounded-xl transition-colors border border-[#1c2433]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-xs font-bold text-white bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 rounded-xl transition-all shadow-lg shadow-emerald-600/20 flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              Complete Task & Save Mindset
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
