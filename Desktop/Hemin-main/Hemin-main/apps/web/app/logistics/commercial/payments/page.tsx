'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { usePagination } from '@/hooks/use-pagination';
import { TablePagination } from '@/components/tables/table-pagination';
import { Payment } from '@/types/logistics';
import { ChevronRight, Plus, Eye } from 'lucide-react';

const mockPayments: Payment[] = [
  { id: '1', paymentNumber: 'PAY-001', orderId: '1', paymentDate: new Date('2026-08-15'), amount: 75000, currency: 'USD', paymentMethod: 'BANK_TRANSFER', status: 'PROCESSED', referenceNumber: 'REF-001', createdAt: new Date(), updatedAt: new Date() },
  { id: '2', paymentNumber: 'PAY-002', orderId: '2', paymentDate: new Date('2026-08-18'), amount: 85000, currency: 'USD', paymentMethod: 'LC', status: 'CLEARED', referenceNumber: 'LC-001', createdAt: new Date(), updatedAt: new Date() },
];

export default function PaymentsPage() {
  const [payments] = useState<Payment[]>(mockPayments);
  const { page, limit, goToPage, changeLimit } = usePagination();

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      PENDING: 'yellow',
      PROCESSED: 'blue',
      CLEARED: 'green',
      FAILED: 'red',
      CANCELLED: 'gray',
    };
    return colors[status] || 'gray';
  };

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
          <span>Commercial</span>
          <ChevronRight className="w-4 h-4" />
          <span>Payments</span>
        </div>
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Payment Management</h1>
            <p className="text-gray-600">Track and manage order payments</p>
          </div>
          <Button>
            <Plus className="w-4 h-4 mr-1" />
            New Payment
          </Button>
        </div>
      </div>

      {payments.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg"><p className="text-gray-600">No payments yet</p></div>
      ) : (
        <>
          <div className="overflow-x-auto bg-white rounded-lg shadow">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Payment #</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Order ID</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Amount</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Method</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Date</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Action</th>
                </tr>
              </thead>
              <tbody>
                {payments.map(p => (
                  <tr key={p.id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium">{p.paymentNumber}</td>
                    <td className="px-4 py-3 text-gray-600">{p.orderId}</td>
                    <td className="px-4 py-3 font-medium">${p.amount.toLocaleString()}</td>
                    <td className="px-4 py-3 text-gray-600">{p.paymentMethod}</td>
                    <td className="px-4 py-3 text-gray-600">{new Date(p.paymentDate).toLocaleDateString()}</td>
                    <td className="px-4 py-3"><Badge variant={getStatusColor(p.status)} label={p.status} /></td>
                    <td className="px-4 py-3"><button className="text-blue-600"><Eye className="w-4 h-4" /></button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <TablePagination page={page} limit={limit} total={payments.length} onPageChange={goToPage} onLimitChange={changeLimit} />
        </>
      )}
    </div>
  );
}
