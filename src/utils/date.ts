import { format, parseISO, isToday, isTomorrow, isPast, differenceInDays } from 'date-fns';
import { zhCN } from 'date-fns/locale';

export function formatDeadline(deadline: string): string {
  const date = parseISO(deadline);

  if (isToday(date)) {
    return `今日 ${format(date, 'HH:mm')}`;
  }

  if (isTomorrow(date)) {
    return `明日 ${format(date, 'HH:mm')}`;
  }

  return format(date, 'MM-dd HH:mm', { locale: zhCN });
}

export function isOverdue(deadline: string): boolean {
  return isPast(parseISO(deadline));
}

export function getDaysRemaining(deadline: string): number {
  return differenceInDays(parseISO(deadline), new Date());
}