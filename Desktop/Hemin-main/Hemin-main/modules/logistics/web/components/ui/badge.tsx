/**
 * Badge component for status display
 */

import React from 'react';
import { cn } from '@/lib/utils';
import { STATUS_COLORS } from '@/lib/constants';

interface BadgeProps {
  status: string;
  label?: string;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ status, label, className }) => {
  const statusColor = STATUS_COLORS[status] || STATUS_COLORS.DRAFT;

  return (
    <span className={cn('inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium', statusColor, className)}>
      {label || status}
    </span>
  );
};

interface BadgeGroupProps {
  children: React.ReactNode;
  className?: string;
}

export const BadgeGroup: React.FC<BadgeGroupProps> = ({ children, className }) => {
  return <div className={cn('flex flex-wrap gap-2', className)}>{children}</div>;
};
