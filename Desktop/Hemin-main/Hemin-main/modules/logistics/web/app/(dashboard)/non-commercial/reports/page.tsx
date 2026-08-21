/**
 * Non-Commercial Reports Page
 */

'use client';

import React from 'react';
import { Header, Breadcrumb } from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import { KPIGrid, KPICard } from '@/components/cards/kpi-card';

export default function ReportsPage() {
  const reportTypes = [
    { title: 'Orders Summary', description: 'Overview of all non-commercial orders', icon: '📋' },
    { title: 'Donor Performance', description: 'Donor commitment fulfillment metrics', icon: '👥' },
    { title: 'Inspection Reports', description: 'Goods inspection findings and results', icon: '🔍' },
    { title: 'Timeline Analysis', description: 'Processing timelines and delays', icon: '⏱️' },
    { title: 'Exception Report', description: 'Issues and exceptions encountered', icon: '⚠️' },
    { title: 'Fulfillment Status', description: 'Commitment fulfillment tracking', icon: '✅' },
  ];

  return (
    <div className="space-y-6">
      <Breadcrumb items={[{ label: 'Logistics' }, { label: 'Non-Commercial' }, { label: 'Reports' }]} />
      <Header title="Reports" subtitle="Generate and view reports" />
      <div className="px-6 space-y-6">
        {/* Quick Stats */}
        <KPIGrid>
          <KPICard title="Total Orders" value={234} color="hemin" />
          <KPICard title="Completed" value={198} color="green" />
          <KPICard title="In Progress" value={28} color="yellow" />
          <KPICard title="Pending" value={8} color="blue" />
        </KPIGrid>

        {/* Report Templates */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {reportTypes.map((report) => (
            <div key={report.title} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="text-3xl mb-3">{report.icon}</div>
              <h3 className="font-semibold text-gray-900 mb-2">{report.title}</h3>
              <p className="text-sm text-gray-600 mb-4">{report.description}</p>
              <Button variant="outline" size="sm" className="w-full">
                Generate Report
              </Button>
            </div>
          ))}
        </div>

        {/* Recent Reports */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Recent Reports</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
              <span>Orders Summary - August 2026</span>
              <Button variant="outline" size="sm">
                Download
              </Button>
            </div>
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
              <span>Donor Performance Report</span>
              <Button variant="outline" size="sm">
                Download
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
