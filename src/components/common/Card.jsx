import React from 'react';
import clsx from 'clsx';

const Card = ({
  children,
  className = '',
  hover = false,
  padding = 'default',
  glass = false,
  ...props
}) => {
  const paddingSizes = {
    none: '',
    sm: 'p-3',
    default: 'p-4',
    lg: 'p-6',
    xl: 'p-8'
  };

  const classes = clsx(
    'rounded-lg',
    glass ? 'glass-effect' : 'bg-surface',
    hover && 'card-hover cursor-pointer',
    paddingSizes[padding],
    className
  );

  return (
    <div className={classes} {...props}>
      {children}
    </div>
  );
};

export default Card;
