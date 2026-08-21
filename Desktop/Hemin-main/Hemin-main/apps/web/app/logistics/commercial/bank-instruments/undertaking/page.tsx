'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { usePagination } from '@/hooks/use-pagination';
import { TablePagination } from '@/components/tables/table-pagination';
import { BankUndertaking } from '@/types/logistics';
import { ChevronRight, Plus, Eye } from 'lucide-react';

const mockUndertakings: BankUndertaking[] = [
  { id: '1', undertakingNumber: 'BU-001', orderId: '1', bankName: 'National Bank', undertakingDate: new Date('2026-08-15'), expiryDate: new Date('2026-11-15'), amount: 150000, currency: 'USD', beneficiary: 'ABC Trader', status: 'ACTIVE', createdAt: new Date(), updatedAt: new Date() },
  { id: '2', undertakingNumber: 'BU-002', orderId: '2', bankName: 'Commercial Bank', undertakingDate: new Date('2026-08-18'), expiryDate: new Date('2026-11-18'), amount: 85000, currency: 'USD', beneficiary: 'XYZ Corp', status: 'ACTIVE', createdAt: new Date(), updatedAt: new Date() },
];

export default function UndertakingPage() {
  const [undertakings] = useState<BankUndertaking[]>(mockUndertakings);
  const { page, limit, goToPage, changeLimit } = usePagination();

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      ACTIVE: 'green',
      EXPIRED: 'red',
      CANCELLED: 'gray',
      CLAIMED: 'orange',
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
          <span>Bank Undertaking</span>
        </div>
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Bank Undertakings</h1>
            <p className="text-gray-600">Manage bank guarantees and undertakings</p>
          </div>
          <Button>
            <Plus className="w-4 h-4 mr-1" />
            New Undertaking
          </Button>
        </div>
      </div>

      {undertakings.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg"><p className="text-gray-600">No undertakings yet</p></div>
      ) : (
        <>
          <div className="overflow-x-auto bg-white rounded-lg shadow">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Undertaking #</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Bank</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Beneficiary</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Amount</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Expiry Date</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Action</th>
                </tr>
              </thead>
              <tbody>
                {undertakings.map(u => (
                  <tr key={u.id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium">{u.undertakingNumber}</td>
                    <td className="px-4 py-3 text-gray-600">{u.bankName}</td>
                    <td className="px-4 py-3 text-gray-600">{u.beneficiary}</td>
                    <td className="px-4 py-3 font-medium">${u.amount.toLocaleString()}</td>
                    <td className="px-4 py-3 text-gray-600">{new Date(u.expiryDate).toLocaleDateString()}</td>
                    <td className="px-4 py-3"><Badge variant={getStatusColor(u.status)} label={u.status} /></td>
                    <td className="px-4 py-3"><button className="text-blue-600"><Eye className="w-4 h-4" /></button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <TablePagination page={page} limit={limit} total={undertakings.length} onPageChange={goToPage} onLimitChange={changeLimit} />
        </>
      )}
    </div>
  );
}
