'use client';

import { useState } from 'react';
import { usePagination } from '@/hooks/use-pagination';
import { TablePagination } from '@/components/tables/table-pagination';
import { AuditLogEntry } from '@/types/logistics';
import { ChevronRight } from 'lucide-react';

const mockAuditLog: AuditLogEntry[] = [
  { id: '1', action: 'CREATE_ORDER', userId: 'user-001', userName: 'John Doe', entityType: 'Order', entityId: 'ORD-001', changes: { status: 'DRAFT' }, timestamp: new Date('2026-08-20T14:30:00'), ipAddress: '192.168.1.1' },
  { id: '2', action: 'UPDATE_ORDER', userId: 'user-001', userName: 'John Doe', entityType: 'Order', entityId: 'ORD-001', changes: { status: 'PENDING' }, timestamp: new Date('2026-08-20T15:00:00'), ipAddress: '192.168.1.1' },
  { id: '3', action: 'APPROVE_PAYMENT', userId: 'user-002', userName: 'Jane Smith', entityType: 'Payment', entityId: 'PAY-001', changes: { status: 'APPROVED' }, timestamp: new Date('2026-08-20T15:30:00'), ipAddress: '192.168.1.50' },
];

export default function AuditLogPage() {
  const [auditLog] = useState<AuditLogEntry[]>(mockAuditLog);
  const { page, limit, goToPage, changeLimit } = usePagination();

  const getActionLabel = (action: string) => {
    const labels: Record<string, string> = {
      CREATE_ORDER: 'Created Order',
      UPDATE_ORDER: 'Updated Order',
      DELETE_ORDER: 'Deleted Order',
      APPROVE_PAYMENT: 'Approved Payment',
      REJECT_PAYMENT: 'Rejected Payment',
      CREATE_SHIPMENT: 'Created Shipment',
      UPDATE_SHIPMENT: 'Updated Shipment',
    };
    return labels[action] || action;
  };

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
          <span>Commercial</span>
          <ChevronRight className="w-4 h-4" />
          <span>Audit Log</span>
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Activity Log</h1>
        <p className="text-gray-600">Track all system activity and user actions</p>
      </div>

      {auditLog.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg"><p className="text-gray-600">No activity yet</p></div>
      ) : (
        <>
          <div className="overflow-x-auto bg-white rounded-lg shadow">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <th className="px-4 py-3 text-left font-semibold text-gray-700">Action</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-700">User</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-700">Entity</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-700">Entity ID</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-700">Timestamp</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-700">IP Address</th>
                </tr>
              </thead>
              <tbody>
                {auditLog.map(log => (
                  <tr key={log.id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">{getActionLabel(log.action)}</td>
                    <td className="px-4 py-3 text-gray-600">{log.userName}</td>
                    <td className="px-4 py-3 text-gray-600">{log.entityType}</td>
                    <td className="px-4 py-3 font-medium text-gray-900">{log.entityId}</td>
                    <td className="px-4 py-3 text-gray-600">{new Date(log.timestamp).toLocaleString()}</td>
                    <td className="px-4 py-3 text-gray-600 font-mono text-xs">{log.ipAddress || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <TablePagination page={page} limit={limit} total={auditLog.length} onPageChange={goToPage} onLimitChange={changeLimit} />
        </>
      )}
    </div>
  );
}
