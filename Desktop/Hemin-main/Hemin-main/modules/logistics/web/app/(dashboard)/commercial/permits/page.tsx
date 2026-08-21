'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { usePagination } from '@/hooks/use-pagination';
import { useFilters } from '@/hooks/use-filters';
import { TableFilters } from '@/components/tables/table-filters';
import { TablePagination } from '@/components/tables/table-pagination';
import { Permit } from '@/types/logistics';
import { ChevronRight, Plus, Eye } from 'lucide-react';

const mockPermits: Permit[] = [
  { id: '1', permitNumber: 'PRM-001', orderId: '1', permitType: 'IMPORT', status: 'APPROVED', applicationDate: new Date('2026-08-16'), approvalDate: new Date('2026-08-17'), expiryDate: new Date('2026-12-17'), issuedBy: 'customs', createdAt: new Date(), updatedAt: new Date() },
  { id: '2', permitNumber: 'PRM-002', orderId: '2', permitType: 'IMPORT', status: 'APPLIED', applicationDate: new Date('2026-08-19'), issuedBy: 'customs', createdAt: new Date(), updatedAt: new Date() },
];

export default function PermitsPage() {
  const [permits] = useState<Permit[]>(mockPermits);
  const { page, limit, goToPage, changeLimit } = usePagination();
  const { filters, updateFilter, clearFilters, hasActiveFilters } = useFilters();

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
          <span>Commercial</span>
          <ChevronRight className="w-4 h-4" />
          <span>Permits</span>
        </div>
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Import/Export Permits</h1>
            <p className="text-gray-600">Manage import and export permits</p>
          </div>
          <Button>
            <Plus className="w-4 h-4 mr-1" />
            New Permit
          </Button>
        </div>
      </div>

      <TableFilters onSearch={(q) => updateFilter('search', q)} filters={[{ key: 'status', label: 'Status', type: 'select', options: [{ label: 'DRAFT', value: 'DRAFT' }, { label: 'APPLIED', value: 'APPLIED' }, { label: 'APPROVED', value: 'APPROVED' }, { label: 'REJECTED', value: 'REJECTED' }] }]} hasActiveFilters={hasActiveFilters} onClearFilters={clearFilters} />

      {permits.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg"><p className="text-gray-600">No permits yet</p></div>
      ) : (
        <>
          <div className="overflow-x-auto bg-white rounded-lg shadow">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Permit #</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Type</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Expiry Date</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Action</th>
                </tr>
              </thead>
              <tbody>
                {permits.map(p => (
                  <tr key={p.id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium">{p.permitNumber}</td>
                    <td className="px-4 py-3 text-gray-600">{p.permitType}</td>
                    <td className="px-4 py-3 text-gray-600">{p.expiryDate ? new Date(p.expiryDate).toLocaleDateString() : '-'}</td>
                    <td className="px-4 py-3"><Badge variant="blue" label={p.status} /></td>
                    <td className="px-4 py-3"><button className="text-blue-600 hover:text-blue-700"><Eye className="w-4 h-4" /></button></td>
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
