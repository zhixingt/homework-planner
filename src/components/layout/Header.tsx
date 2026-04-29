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