'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useCommercialOrders } from '@/hooks/use-commercial-orders';
import { KPICard } from '@/components/cards/kpi-card';
import { BaseTable } from '@/components/tables/base-table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { LoadingSpinner } from '@/components/ui/loading-spinner';
import { ChevronRight } from 'lucide-react';

export default function CommercialDashboard() {
  const { orders, loading, error, fetchOrders } = useCommercialOrders({ limit: 5 });

  useEffect(() => {
    fetchOrders();
  }, []);

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      DRAFT: 'gray',
      PENDING: 'yellow',
      CONFIRMED: 'blue',
      PROCESSING: 'purple',
      PARTIALLY_SHIPPED: 'blue',
      SHIPPED: 'indigo',
      IN_TRANSIT: 'indigo',
      DELIVERED: 'green',
      COMPLETED: 'green',
      CANCELLED: 'red',
      ON_HOLD: 'orange',
    };
    return colors[status] || 'gray';
  };

  const stats = [
    {
      label: 'Total Orders',
      value: 126,
      change: '+12%',
      trend: 'up',
    },
    {
      label: 'Pending Orders',
      value: 23,
      change: '-5%',
      trend: 'down',
    },
    {
      label: 'In Transit',
      value: 18,
      change: '+8%',
      trend: 'up',
    },
    {
      label: 'Total Revenue',
      value: '$2.5M',
      change: '+15%',
      trend: 'up',
    },
  ];

  const quickLinks = [
    { label: 'New Order', href: '/dashboard/commercial/orders/new', icon: '📋' },
    { label: 'Proforma', href: '/dashboard/commercial/proforma', icon: '📄' },
    { label: 'Customs', href: '/dashboard/commercial/customs', icon: '📦' },
    { label: 'Shipments', href: '/dashboard/commercial/shipments', icon: '✈️' },
    { label: 'Payments', href: '/dashboard/commercial/payments', icon: '💳' },
    { label: 'Insurance', href: '/dashboard/commercial/insurance', icon: '🛡️' },
    { label: 'Transport', href: '/dashboard/commercial/transport', icon: '🚚' },
    { label: 'Permits', href: '/dashboard/commercial/permits', icon: '📋' },
    { label: 'LC/CAD/TT', href: '/dashboard/commercial/bank-instruments', icon: '🏦' },
    { label: 'Exceptions', href: '/dashboard/commercial/exceptions', icon: '⚠️' },
    { label: 'Reports', href: '/dashboard/commercial/reports', icon: '📊' },
    { label: 'Audit Log', href: '/dashboard/commercial/audit-log', icon: '📝' },
  ];

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
          <span>Dashboard</span>
          <ChevronRight className="w-4 h-4" />
          <span>Commercial Workflow</span>
        </div>
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Commercial Workflow</h1>
            <p className="text-gray-600">Manage commercial import/export orders and logistics</p>
          </div>
          <Link href="/dashboard/commercial/orders/new">
            <Button>New Order</Button>
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <KPICard
            key={idx}
            label={stat.label}
            value={stat.value}
            change={stat.change}
            trend={stat.trend as 'up' | 'down'}
          />
        ))}
      </div>

      {/* Quick Links */}
      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Access</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {quickLinks.map((link, idx) => (
            <Link key={idx} href={link.href}>
              <button className="w-full p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all text-center">
                <div className="text-2xl mb-2">{link.icon}</div>
                <div className="text-xs font-medium text-gray-700">{link.label}</div>
              </button>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Orders */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-900">Recent Orders</h2>
          <Link href="/dashboard/commercial/orders">
            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">View All</button>
          </Link>
        </div>
        {error && <div className="alert alert-error">{error}</div>}
        {orders.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-lg">
            <p className="text-gray-600">No orders yet</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Order #</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Supplier</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Amount</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Expected Delivery</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Action</th>
                </tr>
              </thead>
              <tbody>
                {orders.map(order => (
                  <tr key={order.id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">{order.orderNumber}</td>
                    <td className="px-4 py-3 text-gray-600">{order.supplierName}</td>
                    <td className="px-4 py-3 font-medium">${order.totalAmount.toLocaleString()}</td>
                    <td className="px-4 py-3 text-gray-600">
                      {new Date(order.expectedDeliveryDate).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant={getStatusColor(order.status)} label={order.status} />
                    </td>
                    <td className="px-4 py-3">
                      <Link href={`/dashboard/commercial/orders/${order.id}`}>
                        <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">View</button>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
