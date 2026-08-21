'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { usePagination } from '@/hooks/use-pagination';
import { TablePagination } from '@/components/tables/table-pagination';
import { TelegraphicTransfer } from '@/types/logistics';
import { ChevronRight, Plus, Eye } from 'lucide-react';

const mockTT: TelegraphicTransfer[] = [
  { id: '1', ttNumber: 'TT-001', orderId: '1', paymentDate: new Date('2026-08-15'), amount: 75000, currency: 'USD', senderBank: 'National Bank', receiverBank: 'ABC Bank', beneficiary: 'Global Traders Inc', referenceNumber: 'REF-001', status: 'RECEIVED', createdAt: new Date(), updatedAt: new Date() },
  { id: '2', ttNumber: 'TT-002', orderId: '2', paymentDate: new Date('2026-08-18'), amount: 85000, currency: 'USD', senderBank: 'Commercial Bank', receiverBank: 'XYZ Bank', beneficiary: 'Tech Solutions Ltd', referenceNumber: 'REF-002', status: 'SENT', createdAt: new Date(), updatedAt: new Date() },
];

export default function TTPage() {
  const [tts] = useState<TelegraphicTransfer[]>(mockTT);
  const { page, limit, goToPage, changeLimit } = usePagination();

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      PENDING: 'yellow',
      INITIATED: 'blue',
      SENT: 'blue',
      RECEIVED: 'green',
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
          <span>Bank Instruments</span>
          <ChevronRight className="w-4 h-4" />
          <span>Telegraphic Transfer</span>
        </div>
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Telegraphic Transfer (TT)</h1>
            <p className="text-gray-600">Track international wire transfers</p>
          </div>
          <Button>
            <Plus className="w-4 h-4 mr-1" />
            New TT
          </Button>
        </div>
      </div>

      {tts.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg"><p className="text-gray-600">No transfers yet</p></div>
      ) : (
        <>
          <div className="overflow-x-auto bg-white rounded-lg shadow">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">TT #</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Amount</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">From Bank</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">To Bank</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Date</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Action</th>
                </tr>
              </thead>
              <tbody>
                {tts.map(tt => (
                  <tr key={tt.id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium">{tt.ttNumber}</td>
                    <td className="px-4 py-3 font-medium">${tt.amount.toLocaleString()}</td>
                    <td className="px-4 py-3 text-gray-600">{tt.senderBank}</td>
                    <td className="px-4 py-3 text-gray-600">{tt.receiverBank}</td>
                    <td className="px-4 py-3 text-gray-600">{new Date(tt.paymentDate).toLocaleDateString()}</td>
                    <td className="px-4 py-3"><Badge variant={getStatusColor(tt.status)} label={tt.status} /></td>
                    <td className="px-4 py-3"><button className="text-blue-600"><Eye className="w-4 h-4" /></button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <TablePagination page={page} limit={limit} total={tts.length} onPageChange={goToPage} onLimitChange={changeLimit} />
        </>
      )}
    </div>
  );
}
