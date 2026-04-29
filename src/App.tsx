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