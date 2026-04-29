import React, { useState } from 'react';
import { SubtaskItem } from './SubtaskItem';
import { Subtask } from '../../types';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';

interface SubtaskListProps {
  subtasks: Subtask[];
  taskId: string;
  onAddSubtask: (subtask: Subtask) => void;
  onToggleSubtask: (subtaskId: string) => void;
  onDeleteSubtask: (subtaskId: string) => void;
}

export function SubtaskList({
  subtasks,
  taskId,
  onAddSubtask,
  onToggleSubtask,
  onDeleteSubtask,
}: SubtaskListProps) {
  const [newSubtask, setNewSubtask] = useState('');

  const handleAdd = () => {
    if (!newSubtask.trim()) return;
    onAddSubtask({
      id: crypto.randomUUID(),
      title: newSubtask.trim(),
      completed: false,
    });
    setNewSubtask('');
  };

  const completedCount = subtasks.filter(s => s.completed).length;

  return (
    <div className="mt-3 pl-4 border-l-2 border-primary/20">
      <div className="text-xs text-text-muted mb-2">
        子任务 {completedCount}/{subtasks.length}
      </div>

      <div className="space-y-1">
        {subtasks.map(subtask => (
          <SubtaskItem
            key={subtask.id}
            subtask={subtask}
            onToggle={() => onToggleSubtask(subtask.id)}
            onDelete={() => onDeleteSubtask(subtask.id)}
          />
        ))}
      </div>

      <div className="mt-2 flex gap-2">
        <Input
          placeholder="添加子任务..."
          value={newSubtask}
          onChange={e => setNewSubtask(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleAdd()}
          className="flex-1"
        />
        <Button variant="secondary" size="sm" onClick={handleAdd}>
          添加
        </Button>
      </div>
    </div>
  );
}