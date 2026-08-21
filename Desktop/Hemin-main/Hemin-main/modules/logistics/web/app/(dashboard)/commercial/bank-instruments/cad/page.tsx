'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { usePagination } from '@/hooks/use-pagination';
import { TablePagination } from '@/components/tables/table-pagination';
import { CashAgainstDocuments } from '@/types/logistics';
import { ChevronRight, Plus, Eye } from 'lucide-react';

const mockCAD: CashAgainstDocuments[] = [
  { id: '1', cadNumber: 'CAD-001', orderId: '1', documentDate: new Date('2026-08-15'), amount: 75000, currency: 'USD', bank: 'National Bank', status: 'RELEASED', releaseDate: new Date('2026-08-17'), createdAt: new Date(), updatedAt: new Date() },
  { id: '2', cadNumber: 'CAD-002', orderId: '2', documentDate: new Date('2026-08-18'), amount: 85000, currency: 'USD', bank: 'Commercial Bank', status: 'PENDING', releaseDate: undefined, createdAt: new Date(), updatedAt: new Date() },
];

export default function CADPage() {
  const [cads] = useState<CashAgainstDocuments[]>(mockCAD);
  const { page, limit, goToPage, changeLimit } = usePagination();

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      PENDING: 'yellow',
      RELEASED: 'green',
      CLEARED: 'green',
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
          <span>Cash Against Documents</span>
        </div>
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Cash Against Documents (CAD)</h1>
            <p className="text-gray-600">Manage CAD transactions and releases</p>
          </div>
          <Button>
            <Plus className="w-4 h-4 mr-1" />
            New CAD
          </Button>
        </div>
      </div>

      {cads.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg"><p className="text-gray-600">No CAD transactions yet</p></div>
      ) : (
        <>
          <div className="overflow-x-auto bg-white rounded-lg shadow">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">CAD #</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Amount</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Bank</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Document Date</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Release Date</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Action</th>
                </tr>
              </thead>
              <tbody>
                {cads.map(cad => (
                  <tr key={cad.id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium">{cad.cadNumber}</td>
                    <td className="px-4 py-3 font-medium">${cad.amount.toLocaleString()}</td>
                    <td className="px-4 py-3 text-gray-600">{cad.bank}</td>
                    <td className="px-4 py-3 text-gray-600">{new Date(cad.documentDate).toLocaleDateString()}</td>
                    <td className="px-4 py-3 text-gray-600">{cad.releaseDate ? new Date(cad.releaseDate).toLocaleDateString() : '-'}</td>
                    <td className="px-4 py-3"><Badge variant={getStatusColor(cad.status)} label={cad.status} /></td>
                    <td className="px-4 py-3"><button className="text-blue-600"><Eye className="w-4 h-4" /></button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <TablePagination page={page} limit={limit} total={cads.length} onPageChange={goToPage} onLimitChange={changeLimit} />
        </>
      )}
    </div>
  );
}
