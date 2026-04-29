import React from 'react';
import { TaskItem } from './TaskItem';
import { Task, Subtask } from '../../types';

interface TaskListProps {
  tasks: Task[];
  onToggleTask: (id: string) => void;
  onUpdateTask: (task: Task) => void;
  onDeleteTask: (id: string) => void;
  onAddSubtask: (taskId: string, subtask: Subtask) => void;
  onToggleSubtask: (taskId: string, subtaskId: string) => void;
  onDeleteSubtask: (taskId: string, subtaskId: string) => void;
}

export function TaskList({
  tasks,
  onToggleTask,
  onUpdateTask,
  onDeleteTask,
  onAddSubtask,
  onToggleSubtask,
  onDeleteSubtask,
}: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <div className="text-center py-12 text-text-muted">
        <div className="text-4xl mb-4">📝</div>
        <p>暂无任务</p>
        <p className="text-sm mt-1">点击上方按钮添加今日任务</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {tasks.map(task => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={() => onToggleTask(task.id)}
          onUpdate={onUpdateTask}
          onDelete={() => onDeleteTask(task.id)}
          onAddSubtask={(subtask) => onAddSubtask(task.id, subtask)}
          onToggleSubtask={(subtaskId) => onToggleSubtask(task.id, subtaskId)}
          onDeleteSubtask={(subtaskId) => onDeleteSubtask(task.id, subtaskId)}
        />
      ))}
    </div>
  );
}