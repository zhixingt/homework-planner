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