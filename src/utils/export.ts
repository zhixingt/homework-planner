import { Task, SUBJECT_LABELS } from '../types';
import { format, parseISO } from 'date-fns';

export function exportToCSV(tasks: Task[]): void {
  const headers = ['任务名称', '科目', '截止时间', '优先级', '状态', '子任务', '创建时间', '完成时间'];

  const rows = tasks.map(task => [
    task.title,
    SUBJECT_LABELS[task.subject],
    format(parseISO(task.deadline), 'yyyy-MM-dd HH:mm'),
    task.priority,
    task.status === 'completed' ? '已完成' : '未完成',
    task.subtasks.map(st => `${st.title}(${st.completed ? '完成' : '未完成'})`).join('; '),
    format(parseISO(task.createdAt), 'yyyy-MM-dd HH:mm'),
    task.completedAt ? format(parseISO(task.completedAt), 'yyyy-MM-dd HH:mm') : '',
  ]);

  const csvContent = [headers, ...rows]
    .map(row => row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(','))
    .join('\n');

  const BOM = '\uFEFF';
  const blob = new Blob([BOM + csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = `作业任务_${format(new Date(), 'yyyy-MM-dd')}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}