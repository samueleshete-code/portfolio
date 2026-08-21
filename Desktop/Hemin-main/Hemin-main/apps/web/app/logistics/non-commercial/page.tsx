/**
 * Non-Commercial Workflow Dashboard
 */

'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Header, Breadcrumb } from '@/components/layout/header';
import { KPIGrid, KPICard } from '@/components/cards/kpi-card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function NonCommercialDashboardPage() {
  const [kpis] = useState({
    totalOrders: 234,
    pendingApproval: 12,
    inInspection: 8,
    completed: 214,
    activeAgreements: 45,
    totalDonors: 28,
  });

  const recentOrders = [
    {
      id: '1',
      orderNumber: 'NC-2026-001',
      donorName: 'UN Foundation',
      status: 'INSPECTION',
      value: 125000,
      date: '2026-08-20',
    },
    {
      id: '2',
      orderNumber: 'NC-2026-002',
      donorName: 'UNICEF',
      status: 'APPROVED',
      value: 85000,
      date: '2026-08-19',
    },
    {
      id: '3',
      orderNumber: 'NC-2026-003',
      donorName: 'World Bank',
      status: 'PENDING_APPROVAL',
      value: 200000,
      date: '2026-08-18',
    },
  ];

  const quickLinks = [
    { label: 'Orders', href: '/dashboard/non-commercial/orders' },
    { label: 'Agreements', href: '/dashboard/non-commercial/agreements' },
    { label: 'Inspection', href: '/dashboard/non-commercial/inspection' },
    { label: 'Acceptance', href: '/dashboard/non-commercial/acceptance' },
    { label: 'Donors', href: '/dashboard/non-commercial/donors' },
    { label: 'Commitments', href: '/dashboard/non-commercial/commitments' },
    { label: 'Follow-up', href: '/dashboard/non-commercial/follow-up' },
    { label: 'Timeline', href: '/dashboard/non-commercial/timeline' },
    { label: 'Reports', href: '/dashboard/non-commercial/reports' },
    { label: 'Exceptions', href: '/dashboard/non-commercial/exceptions' },
    { label: 'Audit Log', href: '/dashboard/non-commercial/audit-log' },
  ];

  return (
    <div className="space-y-6">
      <Breadcrumb
        items={[
          { label: 'Logistics', href: '/dashboard' },
          { label: 'Non-Commercial Workflow' },
        ]}
      />

      <Header
        title="Non-Commercial Workflow"
        subtitle="Manage donor agreements and non-commercial logistics"
        actions={
          <Link href="/dashboard/non-commercial/orders/new">
            <Button>New Order</Button>
          </Link>
        }
      />

      <div className="px-6 space-y-6">
        {/* KPI Cards */}
        <KPIGrid>
          <KPICard
            title="Total Orders"
            value={kpis.totalOrders}
            color="hemin"
          />
          <KPICard
            title="Pending Approval"
            value={kpis.pendingApproval}
            color="yellow"
            trend="up"
            trendValue="+2 this week"
          />
          <KPICard
            title="In Inspection"
            value={kpis.inInspection}
            color="blue"
          />
          <KPICard
            title="Completed"
            value={kpis.completed}
            color="green"
            trend="up"
            trendValue="+8 this month"
          />
        </KPIGrid>

        {/* Donor Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <KPICard
            title="Active Agreements"
            value={kpis.activeAgreements}
            color="hemin"
          />
          <KPICard
            title="Total Donors"
            value={kpis.totalDonors}
            color="blue"
          />
        </div>

        {/* Recent Orders */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Orders</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Order #</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Donor</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Value</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Date</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order.id} className="border-b hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-medium">
                      <Link href={`/dashboard/non-commercial/orders/${order.id}`} className="text-hemin-600 hover:text-hemin-700">
                        {order.orderNumber}
                      </Link>
                    </td>
                    <td className="px-6 py-4 text-sm">{order.donorName}</td>
                    <td className="px-6 py-4 text-sm font-medium">${order.value.toLocaleString()}</td>
                    <td className="px-6 py-4 text-sm">
                      <Badge status={order.status} />
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{order.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Links */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Links</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {quickLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <Button variant="outline" className="w-full text-left">
                  {link.label}
                </Button>
              </Link>
            ))}
          </div>
        </div>

        {/* Workflow Status */}
        <div className="bg-hemin-50 border border-hemin-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Workflow Status</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-hemin-600">{kpis.pendingApproval}</div>
              <p className="text-sm text-gray-600">Awaiting Approval</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-600">{kpis.inInspection}</div>
              <p className="text-sm text-gray-600">Under Inspection</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">{kpis.completed}</div>
              <p className="text-sm text-gray-600">Successfully Completed</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
