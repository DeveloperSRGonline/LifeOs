import React from 'react';
import { Grid, AlertTriangle, ShieldAlert, ArrowUpRight, Flame } from 'lucide-react';
import { useTasks } from '../context/TasksContext';
import { LifeTask } from '../types';

interface EisenhowerMatrixProps {
  onOpenTaskDetail: (task: LifeTask) => void;
}

export const EisenhowerMatrix: React.FC<EisenhowerMatrixProps> = ({ onOpenTaskDetail }) => {
  const { tasks, completeTask } = useTasks();

  // Quadrants:
  // Q1: P1 (Do First - Urgent & Important)
  // Q2: P2 (Schedule - Important, Not Urgent)
  // Q3: P3 (Delegate/Quick - Urgent, Not Important)
  // Q4: P4 (Eliminate - Neither)
  const q1 = tasks.filter(t => t.priority === 'P1' && t.status !== 'done');
  const q2 = tasks.filter(t => t.priority === 'P2' && t.status !== 'done');
  const q3 = tasks.filter(t => t.priority === 'P3' && t.status !== 'done');
  const q4 = tasks.filter(t => t.priority === 'P4' && t.status !== 'done');

  const quadrants = [
    { title: 'DO FIRST (Urgent & Important)', subtitle: 'Priority P1 • Critical deadlines', color: 'border-rose-500/40 bg-rose-950/10 text-rose-400', items: q1 },
    { title: 'SCHEDULE (Important, Not Urgent)', subtitle: 'Priority P2 • Long-term goals & study', color: 'border-amber-500/40 bg-amber-950/10 text-amber-400', items: q2 },
    { title: 'DELEGATE / QUICK (Urgent, Low Importance)', subtitle: 'Priority P3 • Quick administrative items', color: 'border-cyan-500/40 bg-cyan-950/10 text-cyan-400', items: q3 },
    { title: 'ELIMINATE (Neither)', subtitle: 'Priority P4 • Low impact items', color: 'border-slate-500/40 bg-slate-900/20 text-slate-400', items: q4 },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-[#0e121a] border border-[#1c2433] p-5 rounded-2xl shadow-xl">
        <h1 className="text-lg font-bold text-slate-100 font-sans flex items-center gap-2">
          <Grid className="w-5 h-5 text-violet-400" />
          Eisenhower Matrix (2x2 Priority Quadrants)
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Prioritize tasks effectively based on urgency and importance.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {quadrants.map((q, idx) => (
          <div key={idx} className={`bg-[#0e121a] border rounded-2xl p-5 shadow-xl space-y-4 ${q.color.split(' ')[0]}`}>
            <div className="border-b border-[#1c2433] pb-3">
              <h3 className={`text-xs font-bold font-mono ${q.color.split(' ').pop()}`}>
                {q.title}
              </h3>
              <p className="text-[10px] font-mono text-slate-500 mt-0.5">{q.subtitle}</p>
            </div>

            <div className="space-y-2 min-h-[160px]">
              {q.items.length === 0 ? (
                <div className="text-center py-8 text-slate-600 text-xs font-mono">
                  No tasks in this quadrant
                </div>
              ) : (
                q.items.map(task => (
                  <div
                    key={task.id}
                    onClick={() => onOpenTaskDetail(task)}
                    className="p-3 bg-[#151b26] hover:bg-[#1a2230] border border-[#1c2433] hover:border-violet-500/40 rounded-xl transition-all flex items-center justify-between cursor-pointer"
                  >
                    <span className="text-xs font-medium text-slate-200 truncate">
                      {task.title}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                  </div>
                ))
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
