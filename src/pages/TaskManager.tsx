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