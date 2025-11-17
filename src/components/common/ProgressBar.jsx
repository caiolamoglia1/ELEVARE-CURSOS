import React from 'react';
import clsx from 'clsx';

const ProgressBar = ({
  value = 0,
  max = 100,
  showLabel = true,
  size = 'md',
  variant = 'default',
  className = ''
}) => {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

  const sizes = {
    sm: 'h-1',
    md: 'h-2',
    lg: 'h-3'
  };

  const variants = {
    default: 'bg-gradient-to-r from-secondary to-accent',
    success: 'bg-success',
    error: 'bg-error',
    warning: 'bg-amber-500'
  };

  return (
    <div className={clsx('w-full', className)}>
      {showLabel && (
        <div className="flex justify-between items-center mb-1">
          <span className="text-sm text-text-secondary">Progresso</span>
          <span className="text-sm font-semibold text-secondary">
            {Math.round(percentage)}%
          </span>
        </div>
      )}
      
      <div className={clsx('progress-bar', sizes[size])}>
        <div
          className={clsx('progress-fill', variants[variant])}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;
