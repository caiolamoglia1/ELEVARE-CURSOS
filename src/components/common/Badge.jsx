import React from 'react';
import clsx from 'clsx';

const Badge = ({
  children,
  variant = 'primary',
  size = 'md',
  className = ''
}) => {
  const variants = {
    primary: 'badge-primary',
    success: 'badge-success',
    error: 'badge-error',
    warning: 'bg-amber-500 text-white',
    info: 'bg-blue-500 text-white',
    secondary: 'bg-text-secondary text-background'
  };

  const sizes = {
    sm: 'text-xs px-2 py-1',
    md: 'text-sm px-3 py-1',
    lg: 'text-base px-4 py-2'
  };

  return (
    <span
      className={clsx(
        'badge',
        variants[variant],
        sizes[size],
        className
      )}
    >
      {children}
    </span>
  );
};

export default Badge;
