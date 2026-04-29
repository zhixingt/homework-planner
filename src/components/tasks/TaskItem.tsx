import React, { useState } from 'react';
import { Task, SUBJECT_LABELS, PRIORITY_LABELS } from '../../types';
import { SubtaskList } from './SubtaskList';
import { format, parseISO } from 'date-fns';
import { ChevronDown, ChevronRight, Edit2, MoreVertical } from 'lucide-react';

interface TaskItemProps {
  task: Task;
  onToggle: () => void;
  onUpdate: (task: Task) => void;
  onDelete: () => void;
  onAddSubtask: (subtask: any) => void;
  onToggleSubtask: (subtaskId: string) => void;
  onDeleteSubtask: (subtaskId: string) => void;
}

const SUBJECT_COLORS: Record<string, string> = {
  math: 'bg-blue-100 text-blue-700',
  chinese: 'bg-green-100 text-green-700',
  english: 'bg-yellow-100 text-yellow-700',
  physics: 'bg-purple-100 text-purple-700',
  chemistry: 'bg-pink-100 text-pink-700',
  other: 'bg-gray-100 text-gray-700',
};

export function TaskItem({
  task,
  onToggle,
  onUpdate,
  onDelete,
  onAddSubtask,
  onToggleSubtask,
  onDeleteSubtask,
}: TaskItemProps) {
  const [expanded, setExpanded] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  const completedCount = task.subtasks.filter(s => s.completed).length;
  const deadline = parseISO(task.deadline);

  return (
    <div className={`bg-white rounded-card shadow-card p-4 ${task.status === 'completed' ? 'opacity-75' : ''}`}>
      <div className="flex items-start gap-3">
        <button
          onClick={onToggle}
          className={`mt-0.5 w-5 h-5 rounded border-2 flex items-center justify-center transition-all
            ${task.status === 'completed'
              ? 'bg-gradient-to-br from-success to-success-dark border-success text-white'
              : 'border-border hover:border-primary'
            }`}
        >
          {task.status === 'completed' && '✓'}
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className={`font-medium ${task.status === 'completed' ? 'line-through text-text-muted' : 'text-text-primary'}`}>
              {task.title}
            </span>
            <span className={`text-xs px-2 py-0.5 rounded-tag ${SUBJECT_COLORS[task.subject]}`}>
              {SUBJECT_LABELS[task.subject]}
            </span>
            <span className="text-xs text-text-muted">
              优先级: {PRIORITY_LABELS[task.priority]}
            </span>
          </div>

          <div className="flex items-center gap-4 mt-1 text-xs text-text-muted">
            <span>截止: {format(deadline, 'MM-dd HH:mm')}</span>
            {task.subtasks.length > 0 && (
              <span className="text-success-dark">
                子任务 {completedCount}/{task.subtasks.length}
              </span>
            )}
          </div>

          {expanded && task.subtasks.length > 0 && (
            <SubtaskList
              subtasks={task.subtasks}
              taskId={task.id}
              onAddSubtask={onAddSubtask}
              onToggleSubtask={onToggleSubtask}
              onDeleteSubtask={onDeleteSubtask}
            />
          )}
        </div>

        <div className="flex items-center gap-1">
          {task.subtasks.length > 0 && (
            <button
              onClick={() => setExpanded(!expanded)}
              className="p-1 text-text-muted hover:text-text-primary transition-colors"
            >
              {expanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
            </button>
          )}

          <div className="relative">
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="p-1 text-text-muted hover:text-text-primary transition-colors"
            >
              <MoreVertical size={16} />
            </button>

            {showMenu && (
              <div className="absolute right-0 top-8 bg-white rounded-button shadow-lg border border-border z-10 py-1 min-w-[100px]">
                <button
                  onClick={() => { onUpdate(task); setShowMenu(false); }}
                  className="w-full px-3 py-2 text-left text-sm text-text-primary hover:bg-gray-50 flex items-center gap-2"
                >
                  <Edit2 size={14} /> 编辑
                </button>
                <button
                  onClick={() => { onDelete(); setShowMenu(false); }}
                  className="w-full px-3 py-2 text-left text-sm text-red-500 hover:bg-red-50"
                >
                  删除
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}