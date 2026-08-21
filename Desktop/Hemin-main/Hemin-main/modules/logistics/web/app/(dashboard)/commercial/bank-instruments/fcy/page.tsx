'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { usePagination } from '@/hooks/use-pagination';
import { TablePagination } from '@/components/tables/table-pagination';
import { ForeignCurrency } from '@/types/logistics';
import { ChevronRight, Plus, Eye } from 'lucide-react';

const mockFCY: ForeignCurrency[] = [
  { id: '1', fxNumber: 'FX-001', orderId: '1', exchangeDate: new Date('2026-08-15'), sourceCurrency: 'USD', targetCurrency: 'EGP', amount: 150000, rate: 30.5, convertedAmount: 4575000, bank: 'National Bank', status: 'EXECUTED', createdAt: new Date(), updatedAt: new Date() },
  { id: '2', fxNumber: 'FX-002', orderId: '2', exchangeDate: new Date('2026-08-18'), sourceCurrency: 'EUR', targetCurrency: 'USD', amount: 50000, rate: 1.1, convertedAmount: 55000, bank: 'Commercial Bank', status: 'SETTLED', createdAt: new Date(), updatedAt: new Date() },
];

export default function FCYPage() {
  const [fcys] = useState<ForeignCurrency[]>(mockFCY);
  const { page, limit, goToPage, changeLimit } = usePagination();

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      PENDING: 'yellow',
      EXECUTED: 'blue',
      SETTLED: 'green',
      CANCELLED: 'red',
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
          <span>Foreign Currency</span>
        </div>
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Foreign Currency Exchange</h1>
            <p className="text-gray-600">Track FX transactions and conversions</p>
          </div>
          <Button>
            <Plus className="w-4 h-4 mr-1" />
            New FX
          </Button>
        </div>
      </div>

      {fcys.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg"><p className="text-gray-600">No FX transactions yet</p></div>
      ) : (
        <>
          <div className="overflow-x-auto bg-white rounded-lg shadow">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">FX #</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">From</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">To</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Amount</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Rate</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Action</th>
                </tr>
              </thead>
              <tbody>
                {fcys.map(fcy => (
                  <tr key={fcy.id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium">{fcy.fxNumber}</td>
                    <td className="px-4 py-3 text-gray-600">{fcy.sourceCurrency}</td>
                    <td className="px-4 py-3 text-gray-600">{fcy.targetCurrency}</td>
                    <td className="px-4 py-3 font-medium">{fcy.amount.toLocaleString()}</td>
                    <td className="px-4 py-3 font-medium">{fcy.rate.toFixed(4)}</td>
                    <td className="px-4 py-3"><Badge variant={getStatusColor(fcy.status)} label={fcy.status} /></td>
                    <td className="px-4 py-3"><button className="text-blue-600"><Eye className="w-4 h-4" /></button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <TablePagination page={page} limit={limit} total={fcys.length} onPageChange={goToPage} onLimitChange={changeLimit} />
        </>
      )}
    </div>
  );
}
