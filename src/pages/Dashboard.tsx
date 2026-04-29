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