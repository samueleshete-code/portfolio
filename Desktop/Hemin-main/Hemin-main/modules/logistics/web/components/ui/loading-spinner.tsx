/**
 * Loading spinner component
 */

import React from 'react';
import { cn } from '@/lib/utils';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  text?: string;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ size = 'md', className, text }) => {
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-8 w-8',
    lg: 'h-12 w-12',
  };

  return (
    <div className={cn('flex flex-col items-center justify-center', className)}>
      <div
        className={cn(
          'animate-spin rounded-full border-4 border-gray-300 border-t-hemin-500',
          sizeClasses[size]
        )}
      />
      {text && <p className="mt-2 text-gray-600 text-sm">{text}</p>}
    </div>
  );
};

interface SkeletonProps {
  className?: string;
  count?: number;
  lines?: boolean;
}

export const Skeleton: React.FC<SkeletonProps> = ({ className, count = 1, lines = false }) => {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className={cn('bg-gray-200 animate-pulse rounded', lines ? 'h-4 mb-2' : 'h-10 w-full mb-2', className)}
        />
      ))}
    </>
  );
};
