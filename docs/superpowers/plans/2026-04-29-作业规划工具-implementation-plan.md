# 作业规划与打卡统计工具 - 实施计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 搭建一个纯前端的作业规划与打卡统计Web应用，支持任务/子任务管理、本地数据持久化、统计看板可视化

**Architecture:** 基于React 18 + TypeScript + Tailwind CSS，采用组件化架构，使用React Context管理全局状态，LocalStorage持久化数据，ECharts展示统计图表

**Tech Stack:** React 18, TypeScript, Tailwind CSS, ECharts, React Router DOM, Lucide React, Vite

---

## 项目结构

```
src/
├── components/
│   ├── layout/
│   │   └── Header.tsx           # 顶部导航栏
│   ├── stats/
│   │   ├── StatCard.tsx        # 统计卡片组件
│   │   └── WeeklyChart.tsx     # 周统计柱状图
│   ├── tasks/
│   │   ├── TaskList.tsx        # 任务列表容器
│   │   ├── TaskItem.tsx        # 任务卡片
│   │   ├── SubtaskList.tsx     # 子任务列表
│   │   └── SubtaskItem.tsx     # 子任务项
│   └── ui/
│       ├── Button.tsx           # 按钮组件
│       ├── Modal.tsx            # 弹窗组件
│       ├── Input.tsx            # 输入框组件
│       ├── Select.tsx           # 选择器组件
│       └── Checkbox.tsx         # 复选框组件
├── pages/
│   ├── Dashboard.tsx           # 首页
│   └── TaskManager.tsx          # 任务管理页
├── context/
│   └── TaskContext.tsx          # 任务状态管理Context
├── hooks/
│   └── useLocalStorage.ts       # LocalStorage Hook
├── utils/
│   ├── date.ts                  # 日期工具函数
│   ├── stats.ts                 # 统计计算函数
│   └── export.ts                # 导出CSV功能
├── types/
│   └── index.ts                 # TypeScript类型定义
├── App.tsx                      # 根组件
├── main.tsx                     # 入口文件
└── index.css                    # Tailwind入口
```

---

## Task 1: 项目初始化

**Files:**
- Create: `package.json`
- Create: `vite.config.ts`
- Create: `tsconfig.json`
- Create: `tailwind.config.js`
- Create: `postcss.config.js`
- Create: `index.html`

- [ ] **Step 1: 创建 package.json**

```json
{
  "name": "homework-planner",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.22.0",
    "echarts": "^5.5.0",
    "lucide-react": "^0.344.0"
  },
  "devDependencies": {
    "@types/react": "^18.2.56",
    "@types/react-dom": "^18.2.19",
    "@vitejs/plugin-react": "^4.2.1",
    "autoprefixer": "^10.4.17",
    "postcss": "^8.4.35",
    "tailwindcss": "^3.4.1",
    "typescript": "^5.2.2",
    "vite": "^5.1.4"
  }
}
```

- [ ] **Step 2: 创建 vite.config.ts**

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: true
  }
})
```

- [ ] **Step 3: 创建 tsconfig.json**

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    }
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

- [ ] **Step 4: 创建 tailwind.config.js**

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#2563EB',
          light: '#60A5FA',
          dark: '#1E40AF',
        },
        background: '#F0F7FF',
        success: {
          DEFAULT: '#34D399',
          dark: '#059669',
        },
        warning: '#D97706',
        text: {
          primary: '#1E293B',
          secondary: '#64748B',
          muted: '#94A3B8',
        },
        border: '#CBD5E1',
      },
      borderRadius: {
        'card': '16px',
        'button': '10px',
        'tag': '20px',
      },
      boxShadow: {
        'card': '0 2px 8px rgba(37, 99, 235, 0.08)',
      },
    },
  },
  plugins: [],
}
```

- [ ] **Step 5: 创建 postcss.config.js**

```javascript
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

- [ ] **Step 6: 创建 index.html**

```html
<!DOCTYPE html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>作业小管家</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

- [ ] **Step 7: 安装依赖**

```bash
cd D:\Project\xhstest
npm install
```

- [ ] **Step 8: 提交代码**

```bash
git add package.json vite.config.ts tsconfig.json tailwind.config.js postcss.config.js index.html
git commit -m "feat: 项目初始化，配置Vite+React+TypeScript+Tailwind"
```

---

## Task 2: TypeScript类型定义

**Files:**
- Create: `src/types/index.ts`

- [ ] **Step 1: 创建类型定义**

```typescript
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
```

- [ ] **Step 2: 提交代码**

```bash
git add src/types/index.ts
git commit -m "feat: 添加TypeScript类型定义"
```

---

## Task 3: LocalStorage Hook

**Files:**
- Create: `src/hooks/useLocalStorage.ts`

- [ ] **Step 1: 创建 useLocalStorage Hook**

```typescript
import { useState, useEffect, useCallback } from 'react';

export function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T | ((prev: T) => T)) => void] {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  const setValue = useCallback((value: T | ((prev: T) => T)) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error);
    }
  }, [key, storedValue]);

  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === key && e.newValue) {
        try {
          setStoredValue(JSON.parse(e.newValue));
        } catch (error) {
          console.error(`Error parsing storage event for key "${key}":`, error);
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [key]);

  return [storedValue, setValue];
}
```

- [ ] **Step 2: 提交代码**

```bash
git add src/hooks/useLocalStorage.ts
git commit -m "feat: 添加useLocalStorage Hook"
```

---

## Task 4: TaskContext 状态管理

**Files:**
- Create: `src/context/TaskContext.tsx`

- [ ] **Step 1: 创建 TaskContext**

```typescript
import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { Task, Subtask, AppData, User } from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { isToday, isThisWeek, isThisMonth, parseISO, startOfDay, differenceInDays } from 'date-fns';

interface TaskState {
  tasks: Task[];
  user: User;
  settings: { darkMode: boolean; theme: 'default' };
}

type TaskAction =
  | { type: 'ADD_TASK'; payload: Task }
  | { type: 'UPDATE_TASK'; payload: Task }
  | { type: 'DELETE_TASK'; payload: string }
  | { type: 'TOGGLE_TASK'; payload: string }
  | { type: 'ADD_SUBTASK'; payload: { taskId: string; subtask: Subtask } }
  | { type: 'UPDATE_SUBTASK'; payload: { taskId: string; subtask: Subtask } }
  | { type: 'DELETE_SUBTASK'; payload: { taskId: string; subtaskId: string } }
  | { type: 'TOGGLE_SUBTASK'; payload: { taskId: string; subtaskId: string } }
  | { type: 'UPDATE_USER'; payload: Partial<User> }
  | { type: 'LOAD_DATA'; payload: AppData };

const initialState: TaskState = {
  tasks: [],
  user: { name: '小明', streakDays: 0, lastCheckIn: '' },
  settings: { darkMode: false, theme: 'default' },
};

function taskReducer(state: TaskState, action: TaskAction): TaskState {
  switch (action.type) {
    case 'ADD_TASK':
      return { ...state, tasks: [...state.tasks, action.payload] };

    case 'UPDATE_TASK':
      return {
        ...state,
        tasks: state.tasks.map(t => t.id === action.payload.id ? action.payload : t),
      };

    case 'DELETE_TASK':
      return {
        ...state,
        tasks: state.tasks.filter(t => t.id !== action.payload),
      };

    case 'TOGGLE_TASK': {
      const tasks = state.tasks.map(t => {
        if (t.id !== action.payload) return t;
        const isCompleting = t.status === 'pending';
        return {
          ...t,
          status: isCompleting ? 'completed' : 'pending',
          completedAt: isCompleting ? new Date().toISOString() : null,
          subtasks: t.subtasks.map(st => ({ ...st, completed: isCompleting })),
        };
      });
      return { ...state, tasks };
    }

    case 'ADD_SUBTASK':
      return {
        ...state,
        tasks: state.tasks.map(t =>
          t.id === action.payload.taskId
            ? { ...t, subtasks: [...t.subtasks, action.payload.subtask] }
            : t
        ),
      };

    case 'UPDATE_SUBTASK':
      return {
        ...state,
        tasks: state.tasks.map(t =>
          t.id === action.payload.taskId
            ? {
                ...t,
                subtasks: t.subtasks.map(st =>
                  st.id === action.payload.subtask.id ? action.payload.subtask : st
                ),
              }
            : t
        ),
      };

    case 'DELETE_SUBTASK':
      return {
        ...state,
        tasks: state.tasks.map(t =>
          t.id === action.payload.taskId
            ? { ...t, subtasks: t.subtasks.filter(st => st.id !== action.payload.subtaskId) }
            : t
        ),
      };

    case 'TOGGLE_SUBTASK': {
      const tasks = state.tasks.map(t => {
        if (t.id !== action.payload.taskId) return t;
        const subtasks = t.subtasks.map(st =>
          st.id === action.payload.subtaskId ? { ...st, completed: !st.completed } : st
        );
        const allSubtasksDone = subtasks.length > 0 && subtasks.every(st => st.completed);
        return {
          ...t,
          subtasks,
          status: allSubtasksDone ? 'completed' : 'pending',
          completedAt: allSubtasksDone ? new Date().toISOString() : null,
        };
      });
      return { ...state, tasks };
    }

    case 'UPDATE_USER':
      return { ...state, user: { ...state.user, ...action.payload } };

    case 'LOAD_DATA':
      return {
        tasks: action.payload.tasks,
        user: action.payload.user,
        settings: action.payload.settings,
      };

    default:
      return state;
  }
}

interface TaskContextValue {
  state: TaskState;
  addTask: (task: Task) => void;
  updateTask: (task: Task) => void;
  deleteTask: (id: string) => void;
  toggleTask: (id: string) => void;
  addSubtask: (taskId: string, subtask: Subtask) => void;
  updateSubtask: (taskId: string, subtask: Subtask) => void;
  deleteSubtask: (taskId: string, subtaskId: string) => void;
  toggleSubtask: (taskId: string, subtaskId: string) => void;
  getTodayTasks: () => Task[];
  getThisWeekTasks: () => Task[];
  getAllTasks: () => Task[];
  getTodayStats: () => { completed: number; total: number };
  getWeekStats: () => { completed: number; total: number };
  getMonthStats: () => { completed: number; total: number };
  updateStreak: () => void;
}

const TaskContext = createContext<TaskContextValue | null>(null);

const STORAGE_KEY = 'homework-planner-data';

export function TaskProvider({ children }: { children: ReactNode }) {
  const [savedData, setSavedData] = useLocalStorage<AppData>(STORAGE_KEY, {
    tasks: [],
    user: { name: '小明', streakDays: 0, lastCheckIn: '' },
    settings: { darkMode: false, theme: 'default' },
  });

  const [state, dispatch] = useReducer(taskReducer, initialState);

  useEffect(() => {
    if (savedData.tasks.length > 0 || savedData.user.streakDays > 0) {
      dispatch({ type: 'LOAD_DATA', payload: savedData });
    }
  }, []);

  useEffect(() => {
    setSavedData({
      tasks: state.tasks,
      user: state.user,
      settings: state.settings,
    });
  }, [state.tasks, state.user, state.settings, setSavedData]);

  const addTask = (task: Task) => dispatch({ type: 'ADD_TASK', payload: task });
  const updateTask = (task: Task) => dispatch({ type: 'UPDATE_TASK', payload: task });
  const deleteTask = (id: string) => dispatch({ type: 'DELETE_TASK', payload: id });
  const toggleTask = (id: string) => dispatch({ type: 'TOGGLE_TASK', payload: id });

  const addSubtask = (taskId: string, subtask: Subtask) =>
    dispatch({ type: 'ADD_SUBTASK', payload: { taskId, subtask } });
  const updateSubtask = (taskId: string, subtask: Subtask) =>
    dispatch({ type: 'UPDATE_SUBTASK', payload: { taskId, subtask } });
  const deleteSubtask = (taskId: string, subtaskId: string) =>
    dispatch({ type: 'DELETE_SUBTASK', payload: { taskId, subtaskId } });
  const toggleSubtask = (taskId: string, subtaskId: string) =>
    dispatch({ type: 'TOGGLE_SUBTASK', payload: { taskId, subtaskId } });

  const getTodayTasks = () => state.tasks.filter(t => isToday(parseISO(t.deadline)));
  const getThisWeekTasks = () => state.tasks.filter(t => isThisWeek(parseISO(t.deadline)));
  const getAllTasks = () => state.tasks;

  const getTodayStats = () => {
    const today = getTodayTasks();
    const completed = today.filter(t => t.status === 'completed').length;
    return { completed, total: today.length };
  };

  const getWeekStats = () => {
    const week = getThisWeekTasks();
    const completed = week.filter(t => t.status === 'completed').length;
    return { completed, total: week.length };
  };

  const getMonthStats = () => {
    const month = state.tasks.filter(t => isThisMonth(parseISO(t.deadline)));
    const completed = month.filter(t => t.status === 'completed').length;
    return { completed, total: month.length };
  };

  const updateStreak = () => {
    const today = startOfDay(new Date()).toISOString().split('T')[0];
    const lastCheckIn = state.user.lastCheckIn;

    if (lastCheckIn === today) return;

    if (lastCheckIn) {
      const lastDate = parseISO(lastCheckIn);
      const daysDiff = differenceInDays(startOfDay(new Date()), lastDate);

      if (daysDiff === 1) {
        dispatch({ type: 'UPDATE_USER', payload: { streakDays: state.user.streakDays + 1, lastCheckIn: today } });
      } else {
        dispatch({ type: 'UPDATE_USER', payload: { streakDays: 1, lastCheckIn: today } });
      }
    } else {
      dispatch({ type: 'UPDATE_USER', payload: { streakDays: 1, lastCheckIn: today } });
    }
  };

  return (
    <TaskContext.Provider
      value={{
        state,
        addTask,
        updateTask,
        deleteTask,
        toggleTask,
        addSubtask,
        updateSubtask,
        deleteSubtask,
        toggleSubtask,
        getTodayTasks,
        getThisWeekTasks,
        getAllTasks,
        getTodayStats,
        getWeekStats,
        getMonthStats,
        updateStreak,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}

export function useTask() {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTask must be used within a TaskProvider');
  }
  return context;
}
```

- [ ] **Step 2: 安装 date-fns 依赖**

```bash
npm install date-fns
```

- [ ] **Step 3: 提交代码**

```bash
git add src/context/TaskContext.tsx package.json package-lock.json
git commit -m "feat: 添加TaskContext状态管理"
```

---

## Task 5: 通用UI组件

**Files:**
- Create: `src/components/ui/Button.tsx`
- Create: `src/components/ui/Modal.tsx`
- Create: `src/components/ui/Input.tsx`
- Create: `src/components/ui/Select.tsx`
- Create: `src/components/ui/Checkbox.tsx`

- [ ] **Step 1: 创建 Button 组件**

```typescript
import React, { ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}: ButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center font-medium transition-all rounded-button';

  const variantStyles = {
    primary: 'bg-primary text-white hover:bg-primary-dark',
    secondary: 'bg-gray-100 text-text-primary hover:bg-gray-200',
    ghost: 'bg-transparent text-text-secondary hover:bg-gray-100',
  };

  const sizeStyles = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
  };

  return (
    <button
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
```

- [ ] **Step 2: 创建 Modal 组件**

```typescript
import React, { ReactNode, useEffect } from 'react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}

export function Modal({ isOpen, onClose, title, children }: ModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative bg-white rounded-card shadow-card max-w-lg w-full mx-4 max-h-[90vh] overflow-auto">
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h2 className="text-lg font-semibold text-text-primary">{title}</h2>
          <button
            onClick={onClose}
            className="p-1 text-text-muted hover:text-text-primary transition-colors"
          >
            ✕
          </button>
        </div>
        <div className="p-4">{children}</div>
      </div>
    </div>
  );
}
```

- [ ] **Step 3: 创建 Input 组件**

```typescript
import React, { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function Input({ label, error, className = '', ...props }: InputProps) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-text-secondary mb-1">
          {label}
        </label>
      )}
      <input
        className={`w-full px-3 py-2 border border-border rounded-button text-text-primary
          focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary
          placeholder:text-text-muted ${error ? 'border-red-500' : ''} ${className}`}
        {...props}
      />
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
}
```

- [ ] **Step 4: 创建 Select 组件**

```typescript
import React, { SelectHTMLAttributes } from 'react';

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: SelectOption[];
}

export function Select({ label, options, className = '', ...props }: SelectProps) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-text-secondary mb-1">
          {label}
        </label>
      )}
      <select
        className={`w-full px-3 py-2 border border-border rounded-button text-text-primary
          focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary
          bg-white ${className}`}
        {...props}
      >
        {options.map(opt => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
```

- [ ] **Step 5: 创建 Checkbox 组件**

```typescript
import React, { InputHTMLAttributes } from 'react';

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
}

export function Checkbox({ label, className = '', ...props }: CheckboxProps) {
  return (
    <label className={`inline-flex items-center gap-2 cursor-pointer ${className}`}>
      <input
        type="checkbox"
        className="w-5 h-5 rounded border-border text-primary
          focus:ring-2 focus:ring-primary/50 cursor-pointer"
        {...props}
      />
      {label && <span className="text-text-primary">{label}</span>}
    </label>
  );
}
```

- [ ] **Step 6: 提交代码**

```bash
git add src/components/ui/
git commit -m "feat: 添加通用UI组件(Button,Modal,Input,Select,Checkbox)"
```

---

## Task 6: 布局组件 - Header

**Files:**
- Create: `src/components/layout/Header.tsx`

- [ ] **Step 1: 创建 Header 组件**

```typescript
import React from 'react';
import { useTask } from '../../context/TaskContext';

export function Header() {
  const { state } = useTask();

  return (
    <header className="bg-white shadow-card">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 bg-gradient-to-br from-primary-light to-primary rounded-button flex items-center justify-center text-white text-lg">
            📚
          </div>
          <span className="text-xl font-semibold text-primary">作业小管家</span>
        </div>

        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-success to-success-dark flex items-center justify-center text-white font-medium">
          {state.user.name.charAt(0)}
        </div>
      </div>
    </header>
  );
}
```

- [ ] **Step 2: 提交代码**

```bash
git add src/components/layout/Header.tsx
git commit -m "feat: 添加Header布局组件"
```

---

## Task 7: 统计组件 - StatCard

**Files:**
- Create: `src/components/stats/StatCard.tsx`

- [ ] **Step 1: 创建 StatCard 组件**

```typescript
import React, { ReactNode } from 'react';

interface StatCardProps {
  label: string;
  value: string | number;
  subtext?: string;
  highlight?: boolean;
  icon?: ReactNode;
  valueColor?: 'primary' | 'success' | 'warning';
}

export function StatCard({ label, value, subtext, highlight, icon, valueColor = 'primary' }: StatCardProps) {
  const colorStyles = {
    primary: 'text-primary',
    success: 'text-success-dark',
    warning: 'text-warning',
  };

  return (
    <div className={`rounded-card p-5 ${highlight ? 'bg-gradient-to-br from-blue-50 to-blue-100 border-2 border-blue-200' : 'bg-white shadow-card'}`}>
      <div className="text-sm text-text-secondary mb-2">{label}</div>
      <div className={`text-3xl font-bold ${colorStyles[valueColor]}`}>
        {icon && <span className="mr-1">{icon}</span>}
        {value}
      </div>
      {subtext && <div className="text-xs text-text-muted mt-1">{subtext}</div>}
    </div>
  );
}
```

- [ ] **Step 2: 提交代码**

```bash
git add src/components/stats/StatCard.tsx
git commit -m "feat: 添加StatCard统计卡片组件"
```

---

## Task 8: 统计组件 - WeeklyChart

**Files:**
- Create: `src/components/stats/WeeklyChart.tsx`

- [ ] **Step 1: 创建 WeeklyChart 组件**

```typescript
import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';
import { useTask } from '../../context/TaskContext';
import { parseISO, startOfWeek, addDays, format } from 'date-fns';

export function WeeklyChart() {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<echarts.ECharts | null>(null);
  const { state } = useTask();

  useEffect(() => {
    if (!chartRef.current) return;

    chartInstance.current = echarts.init(chartRef.current);

    const weekStart = startOfWeek(new Date(), { weekStartsOn: 1 });
    const days = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

    const data = days.map(day => {
      const dayStr = format(day, 'yyyy-MM-dd');
      const dayTasks = state.tasks.filter(t => format(parseISO(t.deadline), 'yyyy-MM-dd') === dayStr);
      const completed = dayTasks.filter(t => t.status === 'completed').length;
      const total = dayTasks.length;
      return total > 0 ? Math.round((completed / total) * 100) : 0;
    });

    const option = {
      tooltip: {
        trigger: 'axis',
        formatter: '{b}: {c}%',
      },
      grid: {
        left: '3%',
        right: '4%',
        bottom: '3%',
        top: '3%',
        containLabel: true,
      },
      xAxis: {
        type: 'category',
        data: days.map(d => format(d, 'EEE')),
        axisLabel: {
          color: '#94A3B8',
          fontSize: 11,
        },
        axisLine: { show: false },
        axisTick: { show: false },
      },
      yAxis: {
        type: 'value',
        max: 100,
        axisLabel: { show: false },
        splitLine: { show: false },
      },
      series: [
        {
          type: 'bar',
          data: data,
          barWidth: '40%',
          itemStyle: {
            borderRadius: [4, 4, 0, 0],
            color: (params: any) => {
              const value = params.value;
              if (value === 0) return 'rgba(203, 213, 225, 0.5)';
              return new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: '#60A5FA' },
                { offset: 1, color: '#2563EB' },
              ]);
            },
          },
          emphasis: {
            itemStyle: {
              shadowBlur: 10,
              shadowColor: 'rgba(37, 99, 235, 0.3)',
            },
          },
        },
      ],
    };

    chartInstance.current.setOption(option);

    const handleResize = () => chartInstance.current?.resize();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      chartInstance.current?.dispose();
    };
  }, [state.tasks]);

  return <div ref={chartRef} className="w-full h-48" />;
}
```

- [ ] **Step 2: 提交代码**

```bash
git add src/components/stats/WeeklyChart.tsx
git commit -m "feat: 添加WeeklyChart柱状图组件"
```

---

## Task 9: 任务组件 - SubtaskItem

**Files:**
- Create: `src/components/tasks/SubtaskItem.tsx`

- [ ] **Step 1: 创建 SubtaskItem 组件**

```typescript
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
```

- [ ] **Step 2: 提交代码**

```bash
git add src/components/tasks/SubtaskItem.tsx
git commit -m "feat: 添加SubtaskItem子任务组件"
```

---

## Task 10: 任务组件 - SubtaskList

**Files:**
- Create: `src/components/tasks/SubtaskList.tsx`

- [ ] **Step 1: 创建 SubtaskList 组件**

```typescript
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
```

- [ ] **Step 2: 提交代码**

```bash
git add src/components/tasks/SubtaskList.tsx
git commit -m "feat: 添加SubtaskList子任务列表组件"
```

---

## Task 11: 任务组件 - TaskItem

**Files:**
- Create: `src/components/tasks/TaskItem.tsx`

- [ ] **Step 1: 创建 TaskItem 组件**

```typescript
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
```

- [ ] **Step 2: 提交代码**

```bash
git add src/components/tasks/TaskItem.tsx
git commit -m "feat: 添加TaskItem任务卡片组件"
```

---

## Task 12: 任务组件 - TaskList

**Files:**
- Create: `src/components/tasks/TaskList.tsx`

- [ ] **Step 1: 创建 TaskList 组件**

```typescript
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
```

- [ ] **Step 2: 提交代码**

```bash
git add src/components/tasks/TaskList.tsx
git commit -m "feat: 添加TaskList任务列表组件"
```

---

## Task 13: 任务添加/编辑弹窗

**Files:**
- Create: `src/components/tasks/TaskModal.tsx`

- [ ] **Step 1: 创建 TaskModal 组件**

```typescript
import React, { useState, useEffect } from 'react';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Button } from '../ui/Button';
import { Task, Subject, Priority, SUBJECT_LABELS, PRIORITY_LABELS } from '../../types';
import { format } from 'date-fns';

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (task: Task) => void;
  task?: Task;
}

const defaultTask: Omit<Task, 'id' | 'createdAt' | 'completedAt' | 'status'> = {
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

  const handleSubmit = (e: React.FormEvent) => {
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
```

- [ ] **Step 2: 提交代码**

```bash
git add src/components/tasks/TaskModal.tsx
git commit -m "feat: 添加TaskModal任务添加/编辑弹窗"
```

---

## Task 14: 页面 - Dashboard

**Files:**
- Create: `src/pages/Dashboard.tsx`

- [ ] **Step 1: 创建 Dashboard 页面**

```typescript
import React, { useState } from 'react';
import { Header } from '../components/layout/Header';
import { StatCard } from '../components/stats/StatCard';
import { WeeklyChart } from '../components/stats/WeeklyChart';
import { TaskList } from '../components/tasks/TaskList';
import { TaskModal } from '../components/tasks/TaskModal';
import { Button } from '../components/ui/Button';
import { useTask } from '../context/TaskContext';
import { Plus, List, TrendingUp } from 'lucide-react';
import { Task } from '../types';

export function Dashboard() {
  const {
    state,
    getTodayTasks,
    getTodayStats,
    getWeekStats,
    getMonthStats,
    toggleTask,
    addTask,
    updateTask,
    deleteTask,
    addSubtask,
    toggleSubtask,
    deleteSubtask,
  } = useTask();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | undefined>();

  const todayTasks = getTodayTasks();
  const todayStats = getTodayStats();
  const weekStats = getWeekStats();
  const monthStats = getMonthStats();

  const handleSaveTask = (task: Task) => {
    if (editingTask) {
      updateTask(task);
    } else {
      addTask(task);
    }
    setEditingTask(undefined);
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const completionRate = todayStats.total > 0
    ? Math.round((todayStats.completed / todayStats.total) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="max-w-6xl mx-auto px-4 py-6">
        {/* 统计卡片区 */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <StatCard
            label="今日打卡"
            value={`${todayStats.completed}/${todayStats.total}`}
            subtext={`完成率 ${completionRate}%`}
            highlight
          />
          <StatCard
            label="连续打卡"
            value={`${state.user.streakDays}`}
            subtext="天 🔥"
            valueColor="success"
          />
          <StatCard
            label="本周完成"
            value={`${weekStats.completed}`}
            subtext={`总任务 ${weekStats.total}`}
          />
          <StatCard
            label="本月达标"
            value={`${monthStats.total > 0 ? Math.round((monthStats.completed / monthStats.total) * 100) : 0}%`}
            subtext="目标 90%"
            valueColor="warning"
          />
        </div>

        {/* 主内容区 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* 左侧：统计图表 */}
          <div className="lg:col-span-2 bg-white rounded-card shadow-card p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <TrendingUp size={20} className="text-primary" />
                <h2 className="font-semibold text-text-primary">本周完成趋势</h2>
              </div>
              <span className="text-xs px-2 py-1 bg-green-100 text-success-dark rounded-tag">
                较上周 +15%
              </span>
            </div>

            <WeeklyChart />

            <div className="flex gap-3 mt-4">
              <Button onClick={() => { setEditingTask(undefined); setIsModalOpen(true); }}>
                <Plus size={16} className="mr-1" /> 添加今日任务
              </Button>
              <Button variant="secondary">
                <List size={16} className="mr-1" /> 查看全部
              </Button>
            </div>
          </div>

          {/* 右侧：今日任务 */}
          <div className="bg-white rounded-card shadow-card p-6">
            <h2 className="font-semibold text-text-primary mb-4 flex items-center gap-2">
              📝 今日任务
            </h2>

            <TaskList
              tasks={todayTasks.filter(t => t.status === 'pending').slice(0, 5)}
              onToggleTask={toggleTask}
              onUpdateTask={handleEditTask}
              onDeleteTask={deleteTask}
              onAddSubtask={addSubtask}
              onToggleSubtask={toggleSubtask}
              onDeleteSubtask={deleteSubtask}
            />
          </div>
        </div>
      </main>

      <TaskModal
        isOpen={isModalOpen}
        onClose={() => { setIsModalOpen(false); setEditingTask(undefined); }}
        onSave={handleSaveTask}
        task={editingTask}
      />
    </div>
  );
}
```

- [ ] **Step 2: 提交代码**

```bash
git add src/pages/Dashboard.tsx
git commit -m "feat: 添加Dashboard首页"
```

---

## Task 15: 页面 - TaskManager

**Files:**
- Create: `src/pages/TaskManager.tsx`

- [ ] **Step 1: 创建 TaskManager 页面**

```typescript
import React, { useState } from 'react';
import { Header } from '../components/layout/Header';
import { TaskList } from '../components/tasks/TaskList';
import { TaskModal } from '../components/tasks/TaskModal';
import { Button } from '../components/ui/Button';
import { useTask } from '../context/TaskContext';
import { Plus } from 'lucide-react';
import { Task, Subject } from '../types';

type TabType = 'today' | 'week' | 'all';

const TAB_LABELS: Record<TabType, string> = {
  today: '今日',
  week: '本周',
  all: '全部',
};

export function TaskManager() {
  const {
    getTodayTasks,
    getThisWeekTasks,
    getAllTasks,
    toggleTask,
    addTask,
    updateTask,
    deleteTask,
    addSubtask,
    toggleSubtask,
    deleteSubtask,
  } = useTask();

  const [activeTab, setActiveTab] = useState<TabType>('today');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | undefined>();
  const [subjectFilter, setSubjectFilter] = useState<Subject | 'all'>('all');

  const getFilteredTasks = () => {
    let tasks: Task[];
    switch (activeTab) {
      case 'today':
        tasks = getTodayTasks();
        break;
      case 'week':
        tasks = getThisWeekTasks();
        break;
      default:
        tasks = getAllTasks();
    }

    if (subjectFilter !== 'all') {
      tasks = tasks.filter(t => t.subject === subjectFilter);
    }

    return tasks.sort((a, b) => {
      if (a.status === 'completed' && b.status !== 'completed') return 1;
      if (a.status !== 'completed' && b.status === 'completed') return -1;
      return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
    });
  };

  const handleSaveTask = (task: Task) => {
    if (editingTask) {
      updateTask(task);
    } else {
      addTask(task);
    }
    setEditingTask(undefined);
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const filteredTasks = getFilteredTasks();
  const pendingCount = filteredTasks.filter(t => t.status === 'pending').length;
  const completedCount = filteredTasks.filter(t => t.status === 'completed').length;

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="max-w-4xl mx-auto px-4 py-6">
        <div className="bg-white rounded-card shadow-card p-6">
          {/* Tab切换 */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex gap-2">
              {(Object.keys(TAB_LABELS) as TabType[]).map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-button text-sm font-medium transition-colors
                    ${activeTab === tab
                      ? 'bg-primary text-white'
                      : 'bg-gray-100 text-text-secondary hover:bg-gray-200'
                    }`}
                >
                  {TAB_LABELS[tab]}
                </button>
              ))}
            </div>

            <Button onClick={() => { setEditingTask(undefined); setIsModalOpen(true); }}>
              <Plus size={16} className="mr-1" /> 添加任务
            </Button>
          </div>

          {/* 统计信息 */}
          <div className="flex gap-4 mb-4 text-sm">
            <span className="text-text-secondary">
              待完成: <span className="text-warning font-medium">{pendingCount}</span>
            </span>
            <span className="text-text-secondary">
              已完成: <span className="text-success-dark font-medium">{completedCount}</span>
            </span>
          </div>

          {/* 任务列表 */}
          <TaskList
            tasks={filteredTasks}
            onToggleTask={toggleTask}
            onUpdateTask={handleEditTask}
            onDeleteTask={deleteTask}
            onAddSubtask={addSubtask}
            onToggleSubtask={toggleSubtask}
            onDeleteSubtask={deleteSubtask}
          />
        </div>
      </main>

      <TaskModal
        isOpen={isModalOpen}
        onClose={() => { setIsModalOpen(false); setEditingTask(undefined); }}
        onSave={handleSaveTask}
        task={editingTask}
      />
    </div>
  );
}
```

- [ ] **Step 2: 提交代码**

```bash
git add src/pages/TaskManager.tsx
git commit -m "feat: 添加TaskManager任务管理页"
```

---

## Task 16: 入口文件与路由

**Files:**
- Create: `src/App.tsx`
- Create: `src/main.tsx`
- Create: `src/index.css`

- [ ] **Step 1: 创建 App.tsx**

```typescript
import React from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { TaskProvider } from './context/TaskContext';
import { Dashboard } from './pages/Dashboard';
import { TaskManager } from './pages/TaskManager';
import { LayoutGrid, List } from 'lucide-react';

function Navigation() {
  const location = useLocation();

  const navItems = [
    { path: '/', label: '首页', icon: LayoutGrid },
    { path: '/tasks', label: '任务管理', icon: List },
  ];

  return (
    <nav className="bg-white border-t border-border">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex gap-1">
          {navItems.map(({ path, label, icon: Icon }) => (
            <Link
              key={path}
              to={path}
              className={`flex items-center gap-2 px-4 py-3 text-sm font-medium transition-colors border-b-2
                ${location.pathname === path
                  ? 'border-primary text-primary'
                  : 'border-transparent text-text-secondary hover:text-text-primary'
                }`}
            >
              <Icon size={16} />
              {label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}

function App() {
  return (
    <BrowserRouter>
      <TaskProvider>
        <div className="min-h-screen bg-background pb-16">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/tasks" element={<TaskManager />} />
          </Routes>
          <Navigation />
        </div>
      </TaskProvider>
    </BrowserRouter>
  );
}

export default App;
```

- [ ] **Step 2: 创建 main.tsx**

```typescript
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

- [ ] **Step 3: 创建 index.css**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  * {
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  body {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  }
}
```

- [ ] **Step 4: 创建 TypeScript node配置**

```bash
# 创建 tsconfig.node.json
cat > tsconfig.node.json << 'EOF'
{
  "compilerOptions": {
    "composite": true,
    "skipLibCheck": true,
    "module": "ESNext",
    "moduleResolution": "bundler",
    "allowSyntheticDefaultImports": true
  },
  "include": ["vite.config.ts"]
}
EOF
```

- [ ] **Step 5: 提交代码**

```bash
git add src/App.tsx src/main.tsx src/index.css tsconfig.node.json
git commit -m "feat: 添加App入口文件与路由配置"
```

---

## Task 17: 工具函数

**Files:**
- Create: `src/utils/date.ts`
- Create: `src/utils/stats.ts`
- Create: `src/utils/export.ts`

- [ ] **Step 1: 创建 date.ts**

```typescript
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
```

- [ ] **Step 2: 创建 stats.ts**

```typescript
import { Task } from '../types';
import { parseISO, startOfWeek, endOfWeek, startOfMonth, endOfMonth, eachDayOfInterval, format } from 'date-fns';

export function calculateStreak(tasks: Task[], lastCheckIn: string): number {
  if (!lastCheckIn) return 0;

  const today = new Date();
  const lastDate = parseISO(lastCheckIn);
  const daysDiff = Math.floor((today.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24));

  if (daysDiff > 1) return 0;

  let streak = 0;
  let currentDate = today;

  while (true) {
    const dayStr = format(currentDate, 'yyyy-MM-dd');
    const dayTasks = tasks.filter(t => format(parseISO(t.deadline), 'yyyy-MM-dd') === dayStr);

    if (dayTasks.length === 0) break;
    if (dayTasks.some(t => t.status === 'pending')) break;

    streak++;
    currentDate = new Date(currentDate.getTime() - 24 * 60 * 60 * 1000);
  }

  return streak;
}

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
```

- [ ] **Step 3: 创建 export.ts**

```typescript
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
```

- [ ] **Step 4: 提交代码**

```bash
git add src/utils/date.ts src/utils/stats.ts src/utils/export.ts
git commit -m "feat: 添加工具函数(日期处理,统计计算,CSV导出)"
```

---

## Task 18: 最终检查与测试

**Files:**
- 检查所有组件是否正确导出

- [ ] **Step 1: 运行开发服务器**

```bash
npm run dev
```

访问 http://localhost:5173 验证应用是否正常运行。

- [ ] **Step 2: 检查功能**

1. 首页统计看板是否正常显示4个统计卡片
2. 柱状图是否正常渲染
3. 能否添加新任务
4. 能否添加子任务
5. 能否切换任务状态（完成/未完成）
6. LocalStorage是否正常工作（刷新页面数据是否保留）

- [ ] **Step 3: 提交完成**

```bash
git add -A
git commit -m "feat: 完成MVP版本开发"
```

---

## 实施检查清单

### Spec覆盖检查

| 设计文档要求 | 对应Task |
|------------|---------|
| 首页统计看板展示 | Task 7, Task 14 |
| 任务CRUD | Task 9-13 |
| 子任务支持 | Task 9-13 |
| 今日/本周/全部Tab切换 | Task 15 |
| LocalStorage数据持久化 | Task 3, Task 4 |
| 柱状图统计展示 | Task 8 |
| 连续打卡天数计算 | Task 4 |
| 清新学院风视觉风格 | Task 1, Task 5-6 |

### 依赖包清单

```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.22.0",
    "echarts": "^5.5.0",
    "lucide-react": "^0.344.0",
    "date-fns": "^3.3.0"
  }
}
```

---

**Plan saved to:** `docs/superpowers/plans/2026-04-29-作业规划工具-implementation-plan.md`

---

## 执行选项

**1. Subagent-Driven (推荐)** - 我为每个Task启动一个子代理进行开发，任务间有审核检查，快速迭代

**2. Inline Execution** - 在当前会话中使用executing-plans分批执行任务，中间有检查点

**选择哪种方式？**