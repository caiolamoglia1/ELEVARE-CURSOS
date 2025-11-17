import React from 'react';

const Skeleton = ({ className = '', variant = 'rect', ...props }) => {
  const variants = {
    rect: 'rounded',
    circle: 'rounded-full',
    text: 'rounded h-4'
  };

  return (
    <div
      className={`skeleton ${variants[variant]} ${className}`}
      {...props}
    />
  );
};

export const SkeletonCard = () => {
  return (
    <div className="bg-surface rounded-lg p-4 space-y-4">
      <Skeleton className="w-full h-48" />
      <Skeleton className="w-3/4 h-6" />
      <Skeleton className="w-1/2 h-4" />
      <div className="flex gap-2">
        <Skeleton variant="circle" className="w-8 h-8" />
        <Skeleton className="flex-1 h-8" />
      </div>
    </div>
  );
};

export const SkeletonText = ({ lines = 3 }) => {
  return (
    <div className="space-y-2">
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton
          key={i}
          variant="text"
          className={i === lines - 1 ? 'w-2/3' : 'w-full'}
        />
      ))}
    </div>
  );
};

export default Skeleton;
