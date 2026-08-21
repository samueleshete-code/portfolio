/**
 * KPI Card component for dashboard metrics
 */

import React from 'react';
import { cn } from '@/lib/utils';

interface KPICardProps {
  title: string;
  value: string | number;
  icon?: React.ReactNode;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
  color?: 'hemin' | 'green' | 'red' | 'yellow' | 'blue';
  className?: string;
}

export const KPICard: React.FC<KPICardProps> = ({
  title,
  value,
  icon,
  trend = 'neutral',
  trendValue,
  color = 'hemin',
  className,
}) => {
  const colorClasses = {
    hemin: 'text-hemin-500 bg-hemin-50',
    green: 'text-green-500 bg-green-50',
    red: 'text-red-500 bg-red-50',
    yellow: 'text-yellow-500 bg-yellow-50',
    blue: 'text-blue-500 bg-blue-50',
  };

  const trendClasses = {
    up: 'text-green-600',
    down: 'text-red-600',
    neutral: 'text-gray-600',
  };

  return (
    <div className={cn('card', className)}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-gray-600 text-sm font-medium">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-2">{value}</p>
          {trendValue && trend !== 'neutral' && (
            <p className={cn('text-xs mt-2 font-semibold', trendClasses[trend])}>
              {trend === 'up' ? '↑' : '↓'} {trendValue}
            </p>
          )}
        </div>
        {icon && <div className={cn('p-3 rounded-lg', colorClasses[color])}>{icon}</div>}
      </div>
    </div>
  );
};

interface KPIGridProps {
  children: React.ReactNode;
  className?: string;
}

export const KPIGrid: React.FC<KPIGridProps> = ({ children, className }) => {
  return <div className={cn('grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4', className)}>{children}</div>;
};
