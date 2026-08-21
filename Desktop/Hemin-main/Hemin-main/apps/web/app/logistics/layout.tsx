/**
 * Dashboard layout wrapper
 */

import React from 'react';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar will be added here */}
      <div className="flex-1 flex flex-col">
        {/* Header will be added here */}
        <main className="flex-1 overflow-auto">{children}</main>
      </div>
    </div>
  );
}
