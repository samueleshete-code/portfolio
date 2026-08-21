/**
 * Main logistics dashboard
 */

'use client';

import React, { useState } from 'react';
import { Header, Breadcrumb } from '@/components/layout/header';
import { KPIGrid, KPICard } from '@/components/cards/kpi-card';

export default function DashboardPage() {
  const [kpis] = useState({
    totalOrders: 1234,
    pendingOrders: 45,
    completedOrders: 1189,
    totalRevenue: 2500000,
  });

  return (
    <div className="space-y-6">
      <Breadcrumb items={[{ label: 'Logistics' }, { label: 'Dashboard' }]} />

      <Header
        title="Logistics Dashboard"
        subtitle="Overview of your logistics operations"
      />

      <div className="px-6">
        <KPIGrid>
          <KPICard
            title="Total Orders"
            value={kpis.totalOrders}
            color="hemin"
          />
          <KPICard
            title="Pending Orders"
            value={kpis.pendingOrders}
            color="yellow"
            trend="up"
            trendValue="+12%"
          />
          <KPICard
            title="Completed Orders"
            value={kpis.completedOrders}
            color="green"
            trend="up"
            trendValue="+8%"
          />
          <KPICard
            title="Total Revenue"
            value={`$${(kpis.totalRevenue / 1000000).toFixed(1)}M`}
            color="blue"
          />
        </KPIGrid>

        {/* Additional dashboard content will be added here */}
        <div className="mt-8 bg-white rounded-lg shadow-md p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Dashboard Content</h2>
          <p className="text-gray-600">
            Dashboard components and charts will be integrated here.
          </p>
        </div>
      </div>
    </div>
  );
}
