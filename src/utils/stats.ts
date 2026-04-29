import { Task } from '../types';
import { parseISO, startOfWeek, endOfWeek, eachDayOfInterval, format } from 'date-fns';

export function getWeeklyCompletionRates(tasks: Task[]): { day: string; rate: number }[] {
  const today = new Date();
  const weekStart = startOfWeek(today, { weekStartsOn: 1 });
  const weekEnd = endOfWeek(today, { weekStartsOn: 1 });

  const days = eachDayOfInterval({ start: weekStart, end: weekEnd });

  return days.map(day => {
    const dayStr = format(day, 'yyyy-MM-dd');
    const dayTasks = tasks.filter(t => format(parseISO(t.deadline), 'yyyy-MM-dd') === dayStr);

    const completed = dayTasks.filter(t => t.status === 'completed').length;
    const total = dayTasks.length;

    return {
      day: format(day, 'EEE'),
      rate: total > 0 ? Math.round((completed / total) * 100) : 0,
    };
  });
}