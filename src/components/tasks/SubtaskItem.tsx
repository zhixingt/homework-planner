import React from 'react';
import { Checkbox } from '../ui/Checkbox';
import { Subtask } from '../../types';

interface SubtaskItemProps {
  subtask: Subtask;
  onToggle: () => void;
  onDelete: () => void;
}

export function SubtaskItem({ subtask, onToggle, onDelete }: SubtaskItemProps) {
  return (
    <div className={`flex items-center gap-2 py-1.5 px-2 rounded ${subtask.completed ? 'bg-success/10' : 'bg-gray-50'}`}>
      <Checkbox
        checked={subtask.completed}
        onChange={onToggle}
        className={subtask.completed ? 'text-success-dark' : ''}
      />
      <span className={`flex-1 text-sm ${subtask.completed ? 'line-through text-text-muted' : 'text-text-primary'}`}>
        {subtask.title}
      </span>
      <button
        onClick={onDelete}
        className="text-text-muted hover:text-red-500 transition-colors text-xs"
      >
        删除
      </button>
    </div>
  );
}