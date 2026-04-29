import { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { Task, Subtask, AppData, User, TaskStatus } from '../types';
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
        const newStatus: TaskStatus = isCompleting ? 'completed' : 'pending';
        return {
          ...t,
          status: newStatus,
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
        const newStatus: TaskStatus = allSubtasksDone ? 'completed' : 'pending';
        return {
          ...t,
          subtasks,
          status: newStatus,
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