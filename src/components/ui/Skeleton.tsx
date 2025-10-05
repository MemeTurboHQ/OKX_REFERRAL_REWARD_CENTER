import React from 'react';
import clsx from 'clsx';

interface SkeletonProps {
  className?: string;
  children?: React.ReactNode;
}

const Skeleton: React.FC<SkeletonProps> = ({ className, children }) => {
  const baseClasses = [
    'animate-pulse',
    'bg-gradient-to-r',
    'from-gray-800',
    'via-gray-700',
    'to-gray-800',
    'bg-[length:200%_100%]',
    'rounded-lg'
  ];

  const skeletonClasses = clsx(baseClasses, className);

  return (
    <div className={skeletonClasses}>
      {children}
    </div>
  );
};

// 预设的骨架屏组件
export const SkeletonText: React.FC<{ className?: string }> = ({ className }) => (
  <Skeleton className={clsx('h-4', className)} />
);

export const SkeletonCard: React.FC = () => (
  <div className="space-y-4 p-6">
    <Skeleton className="h-6 w-1/4" />
    <div className="space-y-2">
      <SkeletonText />
      <SkeletonText className="w-5/6" />
      <SkeletonText className="w-3/4" />
    </div>
  </div>
);

export const SkeletonTable: React.FC = () => (
  <div className="space-y-3">
    {[...Array(3)].map((_, i) => (
      <div key={i} className="flex space-x-4 p-4">
        <Skeleton className="h-12 w-1/3" />
        <Skeleton className="h-12 w-1/4" />
        <Skeleton className="h-12 w-1/4" />
        <Skeleton className="h-12 w-1/6" />
      </div>
    ))}
  </div>
);

export default Skeleton;