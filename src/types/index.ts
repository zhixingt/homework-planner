export type Subject = 'math' | 'chinese' | 'english' | 'physics' | 'chemistry' | 'other';
export type Priority = 'low' | 'medium' | 'high';
export type TaskStatus = 'pending' | 'completed';

export interface Subtask {
  id: string;
  title: string;
  completed: boolean;
}

export interface Task {
  id: string;
  title: string;
  subject: Subject;
  deadline: string; // ISO date string
  priority: Priority;
  status: TaskStatus;
  subtasks: Subtask[];
  createdAt: string;
  completedAt: string | null;
}

export interface User {
  name: string;
  streakDays: number;
  lastCheckIn: string; // YYYY-MM-DD
}

export interface Settings {
  darkMode: boolean;
  theme: 'default';
}

export interface AppData {
  tasks: Task[];
  user: User;
  settings: Settings;
}

export const SUBJECT_LABELS: Record<Subject, string> = {
  math: '数学',
  chinese: '语文',
  english: '英语',
  physics: '物理',
  chemistry: '化学',
  other: '其他',
};

export const PRIORITY_LABELS: Record<Priority, string> = {
  low: '低',
  medium: '中',
  high: '高',
};