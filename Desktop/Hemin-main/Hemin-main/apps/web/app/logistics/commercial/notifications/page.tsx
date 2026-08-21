'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { usePagination } from '@/hooks/use-pagination';
import { TablePagination } from '@/components/tables/table-pagination';
import { Notification } from '@/types/logistics';
import { ChevronRight, Bell, Trash2 } from 'lucide-react';

const mockNotifications: Notification[] = [
  { id: '1', type: 'ORDER_CREATED', title: 'New Order Created', message: 'Order ORD-001 has been created successfully', recipientId: 'user-001', orderId: 'ORD-001', status: 'UNREAD', actionUrl: '/dashboard/commercial/orders/1', createdAt: new Date('2026-08-20T14:30:00') },
  { id: '2', type: 'PAYMENT_APPROVED', title: 'Payment Approved', message: 'Payment for order ORD-001 has been approved', recipientId: 'user-001', orderId: 'ORD-001', status: 'READ', actionUrl: '/dashboard/commercial/payments', createdAt: new Date('2026-08-20T15:00:00'), readAt: new Date('2026-08-20T15:30:00') },
  { id: '3', type: 'SHIPMENT_DELAYED', title: 'Shipment Delayed', message: 'Shipment SHP-001 has been delayed due to weather', recipientId: 'user-001', orderId: 'ORD-001', status: 'UNREAD', actionUrl: '/dashboard/commercial/shipments', createdAt: new Date('2026-08-20T16:00:00') },
];

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);
  const { page, limit, goToPage, changeLimit } = usePagination();

  const handleMarkAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, status: 'READ', readAt: new Date() } : n));
  };

  const handleDelete = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const unreadCount = notifications.filter(n => n.status === 'UNREAD').length;

  const getTypeIcon = (type: string) => {
    const icons: Record<string, string> = {
      ORDER_CREATED: '📋',
      PAYMENT_APPROVED: '✅',
      PAYMENT_REJECTED: '❌',
      SHIPMENT_DISPATCHED: '🚀',
      SHIPMENT_DELAYED: '⏱️',
      CUSTOMS_CLEARED: '✅',
      DELIVERY_COMPLETED: '📦',
    };
    return icons[type] || '🔔';
  };

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
          <span>Commercial</span>
          <ChevronRight className="w-4 h-4" />
          <span>Notifications</span>
        </div>
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Notifications</h1>
            <p className="text-gray-600">Stay updated with system notifications</p>
          </div>
          {unreadCount > 0 && (
            <div className="bg-red-50 border border-red-200 rounded-lg px-3 py-2">
              <p className="text-sm font-medium text-red-800">{unreadCount} unread</p>
            </div>
          )}
        </div>
      </div>

      {notifications.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <Bell className="w-12 h-12 text-gray-400 mx-auto mb-3" />
          <p className="text-gray-600">No notifications</p>
        </div>
      ) : (
        <>
          <div className="space-y-3">
            {notifications.map(notif => (
              <div
                key={notif.id}
                className={`p-4 rounded-lg border-2 ${
                  notif.status === 'UNREAD'
                    ? 'bg-blue-50 border-blue-200'
                    : 'bg-white border-gray-200'
                }`}
              >
                <div className="flex items-start gap-4">
                  <span className="text-2xl mt-1">{getTypeIcon(notif.type)}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h3 className="font-semibold text-gray-900">{notif.title}</h3>
                      {notif.status === 'UNREAD' && (
                        <Badge variant="blue" label="New" />
                      )}
                    </div>
                    <p className="text-gray-600 text-sm mb-2">{notif.message}</p>
                    <p className="text-xs text-gray-500">
                      {new Date(notif.createdAt).toLocaleString()}
                    </p>
                  </div>
                  <div className="flex gap-2 flex-shrink-0">
                    {notif.status === 'UNREAD' && (
                      <button
                        onClick={() => handleMarkAsRead(notif.id)}
                        className="px-3 py-1 bg-blue-600 text-white text-xs rounded hover:bg-blue-700"
                      >
                        Mark Read
                      </button>
                    )}
                    <button
                      onClick={() => handleDelete(notif.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <TablePagination
            page={page}
            limit={limit}
            total={notifications.length}
            onPageChange={goToPage}
            onLimitChange={changeLimit}
          />
        </>
      )}
    </div>
  );
}
