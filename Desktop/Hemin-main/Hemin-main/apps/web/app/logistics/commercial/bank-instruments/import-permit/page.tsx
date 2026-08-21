'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { usePagination } from '@/hooks/use-pagination';
import { TablePagination } from '@/components/tables/table-pagination';
import { BankImportPermit } from '@/types/logistics';
import { ChevronRight, Plus, Eye } from 'lucide-react';

const mockPermits: BankImportPermit[] = [
  { id: '1', permitNumber: 'BIP-001', orderId: '1', bankName: 'National Bank', permitDate: new Date('2026-08-15'), expiryDate: new Date('2026-11-15'), amount: 150000, currency: 'USD', importBy: 'ABC Importer', status: 'ACTIVE', createdAt: new Date(), updatedAt: new Date() },
  { id: '2', permitNumber: 'BIP-002', orderId: '2', bankName: 'Commercial Bank', permitDate: new Date('2026-08-18'), expiryDate: new Date('2026-11-18'), amount: 85000, currency: 'USD', importBy: 'XYZ Imports', status: 'ACTIVE', createdAt: new Date(), updatedAt: new Date() },
];

export default function ImportPermitPage() {
  const [permits] = useState<BankImportPermit[]>(mockPermits);
  const { page, limit, goToPage, changeLimit } = usePagination();

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      ACTIVE: 'green',
      EXPIRED: 'red',
      USED: 'blue',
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
          <span>Import Permit</span>
        </div>
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Bank Import Permits</h1>
            <p className="text-gray-600">Manage bank-issued import permits</p>
          </div>
          <Button>
            <Plus className="w-4 h-4 mr-1" />
            New Permit
          </Button>
        </div>
      </div>

      {permits.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg"><p className="text-gray-600">No permits yet</p></div>
      ) : (
        <>
          <div className="overflow-x-auto bg-white rounded-lg shadow">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Permit #</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Bank</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Import By</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Amount</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Expiry Date</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Action</th>
                </tr>
              </thead>
              <tbody>
                {permits.map(p => (
                  <tr key={p.id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium">{p.permitNumber}</td>
                    <td className="px-4 py-3 text-gray-600">{p.bankName}</td>
                    <td className="px-4 py-3 text-gray-600">{p.importBy}</td>
                    <td className="px-4 py-3 font-medium">${p.amount.toLocaleString()}</td>
                    <td className="px-4 py-3 text-gray-600">{new Date(p.expiryDate).toLocaleDateString()}</td>
                    <td className="px-4 py-3"><Badge variant={getStatusColor(p.status)} label={p.status} /></td>
                    <td className="px-4 py-3"><button className="text-blue-600"><Eye className="w-4 h-4" /></button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <TablePagination page={page} limit={limit} total={permits.length} onPageChange={goToPage} onLimitChange={changeLimit} />
        </>
      )}
    </div>
  );
}
