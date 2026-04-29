import { useState, useEffect, FormEvent } from 'react';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Button } from '../ui/Button';
import { Task, Subject, Priority, Subtask, SUBJECT_LABELS, PRIORITY_LABELS } from '../../types';
import { format } from 'date-fns';

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (task: Task) => void;
  task?: Task;
}

const defaultTask: {
  title: string;
  subject: Subject;
  deadline: string;
  priority: Priority;
  subtasks: Subtask[];
} = {
  title: '',
  subject: 'other',
  deadline: format(new Date(), "yyyy-MM-dd'T'HH:mm"),
  priority: 'medium',
  subtasks: [],
};

export function TaskModal({ isOpen, onClose, onSave, task }: TaskModalProps) {
  const [formData, setFormData] = useState(defaultTask);
  const [errors, setErrors] = useState<{ title?: string }>({});

  useEffect(() => {
    if (task) {
      setFormData({
        title: task.title,
        subject: task.subject,
        deadline: format(new Date(task.deadline), "yyyy-MM-dd'T'HH:mm"),
        priority: task.priority,
        subtasks: task.subtasks,
      });
    } else {
      setFormData(defaultTask);
    }
    setErrors({});
  }, [task, isOpen]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      setErrors({ title: '请输入任务名称' });
      return;
    }

    const taskData: Task = {
      id: task?.id || crypto.randomUUID(),
      title: formData.title.trim(),
      subject: formData.subject,
      deadline: new Date(formData.deadline).toISOString(),
      priority: formData.priority,
      status: task?.status || 'pending',
      subtasks: formData.subtasks,
      createdAt: task?.createdAt || new Date().toISOString(),
      completedAt: task?.completedAt || null,
    };

    onSave(taskData);
    onClose();
  };

  const subjectOptions = Object.entries(SUBJECT_LABELS).map(([value, label]) => ({ value, label }));
  const priorityOptions = Object.entries(PRIORITY_LABELS).map(([value, label]) => ({ value, label }));

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={task ? '编辑任务' : '添加任务'}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="任务名称"
          placeholder="请输入任务名称"
          value={formData.title}
          onChange={e => setFormData({ ...formData, title: e.target.value })}
          error={errors.title}
          autoFocus
        />

        <Select
          label="科目"
          options={subjectOptions}
          value={formData.subject}
          onChange={e => setFormData({ ...formData, subject: e.target.value as Subject })}
        />

        <div className="grid grid-cols-2 gap-4">
          <Input
            label="截止时间"
            type="datetime-local"
            value={formData.deadline}
            onChange={e => setFormData({ ...formData, deadline: e.target.value })}
          />

          <Select
            label="优先级"
            options={priorityOptions}
            value={formData.priority}
            onChange={e => setFormData({ ...formData, priority: e.target.value as Priority })}
          />
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t border-border">
          <Button type="button" variant="secondary" onClick={onClose}>
            取消
          </Button>
          <Button type="submit">
            {task ? '保存' : '添加'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}