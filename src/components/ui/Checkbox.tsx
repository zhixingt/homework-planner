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