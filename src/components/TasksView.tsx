import React, { useState } from 'react';
import { Plus, Kanban, ListFilter, CheckCircle2, Circle, Clock, Tag, Brain, Sparkles } from 'lucide-react';
import { useTasks } from '../context/TasksContext';
import { LifeTask, TaskPriority } from '../types';
import { TaskQuickInput } from './TaskQuickInput';
import { TaskCompletionModal } from './TaskCompletionModal';

interface TasksViewProps {
  onOpenTaskDetail: (task: LifeTask) => void;
  filterView?: 'inbox' | 'next7' | 'all';
}

export const TasksView: React.FC<TasksViewProps> = ({ onOpenTaskDetail, filterView = 'all' }) => {
  const { tasks, lists, completeTask, addTask, addList } = useTasks();
  const [selectedListId, setSelectedListId] = useState<string | 'all' | 'inbox'>('all');
  const [newListName, setNewListName] = useState('');
  const [showAddList, setShowAddList] = useState(false);
  const [taskToComplete, setTaskToComplete] = useState<LifeTask | null>(null);

  const todayStr = new Date().toISOString().split('T')[0];
  const next7Str = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

  // Filter logic based on tab / sidebar context
  const filteredTasks = tasks.filter(t => {
    if (filterView === 'inbox') return t.listId === null;
    if (filterView === 'next7') return t.dueDate && t.dueDate >= todayStr && t.dueDate <= next7Str;

    if (selectedListId === 'inbox') return t.listId === null;
    if (selectedListId !== 'all') return t.listId === selectedListId;
    return true;
  });

  const handleAddListSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newListName.trim()) {
      addList(newListName.trim());
      setNewListName('');
      setShowAddList(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Quick Add Bar with Custom Mini Calendar Overlay, Priority & Tags */}
      <TaskQuickInput
        defaultDueDate={todayStr}
        placeholder="Add task to Board... (Select custom date, priority, or type #tags)"
        onAddTask={(newTask) => {
          addTask({
            title: newTask.title,
            dueDate: newTask.dueDate,
            priority: newTask.priority,
            tags: newTask.tags,
            status: 'todo',
            listId: selectedListId === 'all' || selectedListId === 'inbox' ? null : selectedListId,
          });
        }}
      />
      {/* Top Header & List Tabs */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-[#0e121a] border border-[#1c2433] p-4 rounded-2xl shadow-xl">
        <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0">
          <button
            onClick={() => setSelectedListId('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono font-semibold transition-all whitespace-nowrap ${
              selectedListId === 'all'
                ? 'bg-violet-600/20 text-violet-300 border border-violet-500/40'
                : 'text-slate-400 hover:bg-[#151b26] border border-transparent'
            }`}
          >
            All Tasks ({tasks.length})
          </button>

          <button
            onClick={() => setSelectedListId('inbox')}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono font-semibold transition-all whitespace-nowrap ${
              selectedListId === 'inbox'
                ? 'bg-violet-600/20 text-violet-300 border border-violet-500/40'
                : 'text-slate-400 hover:bg-[#151b26] border border-transparent'
            }`}
          >
            Inbox ({tasks.filter(t => t.listId === null).length})
          </button>

          {lists.map(l => (
            <button
              key={l.id}
              onClick={() => setSelectedListId(l.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-semibold transition-all whitespace-nowrap ${
                selectedListId === l.id
                  ? 'bg-violet-600/20 text-violet-300 border border-violet-500/40'
                  : 'text-slate-400 hover:bg-[#151b26] border border-transparent'
              }`}
            >
              {l.name} ({tasks.filter(t => t.listId === l.id).length})
            </button>
          ))}
        </div>

        {/* Add List Button */}
        <div className="shrink-0">
          {!showAddList ? (
            <button
              onClick={() => setShowAddList(true)}
              className="px-3 py-1.5 bg-[#151b26] hover:bg-[#1c2433] text-slate-300 rounded-xl text-xs font-mono border border-[#1c2433] flex items-center gap-1.5 transition-all"
            >
              <Plus className="w-3.5 h-3.5 text-violet-400" />
              <span>New Board List</span>
            </button>
          ) : (
            <form onSubmit={handleAddListSubmit} className="flex items-center gap-2">
              <input
                type="text"
                value={newListName}
                onChange={(e) => setNewListName(e.target.value)}
                placeholder="List name..."
                className="bg-[#07090e] border border-[#1c2433] rounded-lg px-2.5 py-1 text-xs text-slate-100 focus:outline-none"
                autoFocus
              />
              <button type="submit" className="px-2 py-1 bg-violet-600 text-white rounded-lg text-xs font-mono">
                Add
              </button>
              <button
                type="button"
                onClick={() => setShowAddList(false)}
                className="px-2 py-1 text-slate-400 text-xs font-mono"
              >
                Cancel
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Kanban / List Grid Container */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {['todo', 'in_progress', 'done'].map((statusKey) => {
          const columnTasks = filteredTasks.filter(t => t.status === statusKey);
          const title =
            statusKey === 'todo' ? 'To Do' :
            statusKey === 'in_progress' ? 'In Progress' : 'Completed';

          return (
            <div
              key={statusKey}
              className="bg-[#0e121a] border border-[#1c2433] rounded-2xl p-4 flex flex-col min-h-[400px] shadow-xl"
            >
              <div className="flex items-center justify-between pb-3 border-b border-[#1c2433] mb-3">
                <h3 className="text-xs font-bold text-slate-200 font-mono tracking-wider flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${
                    statusKey === 'todo' ? 'bg-amber-400' :
                    statusKey === 'in_progress' ? 'bg-violet-400' : 'bg-emerald-400'
                  }`} />
                  {title}
                </h3>
                <span className="text-[10px] font-mono font-bold text-slate-500 bg-[#151b26] px-2 py-0.5 rounded border border-[#1c2433]">
                  {columnTasks.length}
                </span>
              </div>

              <div className="flex-1 space-y-2 overflow-y-auto">
                {columnTasks.map(task => {
                  const isDone = task.status === 'done';

                  return (
                    <div
                      key={task.id}
                      className="p-3 bg-[#151b26] hover:bg-[#1a2230] border border-[#1c2433] hover:border-violet-500/40 rounded-xl transition-all space-y-2 cursor-pointer group"
                      onClick={() => onOpenTaskDetail(task)}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              if (isDone) {
                                completeTask(task.id);
                              } else {
                                setTaskToComplete(task);
                              }
                            }}
                            className="shrink-0 text-slate-500 hover:text-emerald-400 transition-colors"
                            title={isDone ? "Mark as Incomplete" : "Complete Task with Mindset Reflection"}
                          >
                            {isDone ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                            ) : (
                              <Circle className="w-4 h-4 hover:scale-110 transition-transform" />
                            )}
                          </button>
                          <span className={`text-xs font-semibold truncate ${isDone ? 'line-through text-slate-500' : 'text-slate-200'}`}>
                            {task.title}
                          </span>
                        </div>

                        <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded border shrink-0 ${
                          task.priority === 'P1' ? 'bg-rose-500/10 text-rose-400 border-rose-500/20' :
                          task.priority === 'P2' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                          'bg-slate-500/10 text-slate-400 border-slate-500/20'
                        }`}>
                          {task.priority}
                        </span>
                      </div>

                      {/* Mindset snippet or description preview */}
                      {task.mindset && isDone && (
                        <div className="flex items-center gap-1.5 text-[10px] font-mono bg-[#0e121a] p-1.5 rounded-lg border border-[#1c2433] text-slate-400">
                          <Brain className="w-3 h-3 text-violet-400 shrink-0" />
                          <span className="capitalize font-semibold text-violet-300">{task.mindset}:</span>
                          <span className="truncate italic">{task.mindsetText || 'Reflection saved'}</span>
                        </div>
                      )}

                      {task.dueDate && (
                        <div className="flex items-center gap-1 text-[10px] font-mono text-slate-500">
                          <Clock className="w-3 h-3" />
                          <span>{task.dueDate}</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Task Completion Mindset Modal */}
      <TaskCompletionModal
        task={taskToComplete}
        onClose={() => setTaskToComplete(null)}
        onConfirmComplete={(taskId, mindset, mindsetText) => {
          completeTask(taskId, mindset, mindsetText);
        }}
      />
    </div>
  );
};
