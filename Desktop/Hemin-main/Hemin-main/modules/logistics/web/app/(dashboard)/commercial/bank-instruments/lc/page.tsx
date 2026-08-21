'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { usePagination } from '@/hooks/use-pagination';
import { TablePagination } from '@/components/tables/table-pagination';
import { LetterOfCredit } from '@/types/logistics';
import { ChevronRight, Plus, Eye } from 'lucide-react';

const mockLC: LetterOfCredit[] = [
  { id: '1', lcNumber: 'LC-001', orderId: '1', issueDate: new Date('2026-08-15'), expiryDate: new Date('2026-11-15'), amount: 150000, currency: 'USD', bankName: 'National Bank', advisingBank: 'ABC Bank', status: 'OPENED', terms: 'Sight LC', createdAt: new Date(), updatedAt: new Date() },
  { id: '2', lcNumber: 'LC-002', orderId: '2', issueDate: new Date('2026-08-18'), expiryDate: new Date('2026-11-18'), amount: 85000, currency: 'USD', bankName: 'Commercial Bank', status: 'UTILISED', terms: '30/60 days', createdAt: new Date(), updatedAt: new Date() },
];

export default function LCPage() {
  const [lcs] = useState<LetterOfCredit[]>(mockLC);
  const { page, limit, goToPage, changeLimit } = usePagination();

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      OPENED: 'blue',
      AMENDMENT: 'yellow',
      UTILISED: 'green',
      EXPIRED: 'red',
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
          <span>Letter of Credit</span>
        </div>
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Letters of Credit</h1>
            <p className="text-gray-600">Manage LC documentation and tracking</p>
          </div>
          <Button>
            <Plus className="w-4 h-4 mr-1" />
            New LC
          </Button>
        </div>
      </div>

      {lcs.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg"><p className="text-gray-600">No LCs yet</p></div>
      ) : (
        <>
          <div className="overflow-x-auto bg-white rounded-lg shadow">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">LC #</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Amount</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Bank</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Issue Date</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Expiry Date</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Action</th>
                </tr>
              </thead>
              <tbody>
                {lcs.map(lc => (
                  <tr key={lc.id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium">{lc.lcNumber}</td>
                    <td className="px-4 py-3 font-medium">${lc.amount.toLocaleString()}</td>
                    <td className="px-4 py-3 text-gray-600">{lc.bankName}</td>
                    <td className="px-4 py-3 text-gray-600">{new Date(lc.issueDate).toLocaleDateString()}</td>
                    <td className="px-4 py-3 text-gray-600">{new Date(lc.expiryDate).toLocaleDateString()}</td>
                    <td className="px-4 py-3"><Badge variant={getStatusColor(lc.status)} label={lc.status} /></td>
                    <td className="px-4 py-3"><button className="text-blue-600"><Eye className="w-4 h-4" /></button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <TablePagination page={page} limit={limit} total={lcs.length} onPageChange={goToPage} onLimitChange={changeLimit} />
        </>
      )}
    </div>
  );
}
