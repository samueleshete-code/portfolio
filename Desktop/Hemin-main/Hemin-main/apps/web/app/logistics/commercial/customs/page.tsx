'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { usePagination } from '@/hooks/use-pagination';
import { useFilters } from '@/hooks/use-filters';
import { TableFilters } from '@/components/tables/table-filters';
import { TablePagination } from '@/components/tables/table-pagination';
import { CustomsDeclaration } from '@/types/logistics';
import { ChevronRight, Plus, Eye } from 'lucide-react';

const mockCustoms: CustomsDeclaration[] = [
  {
    id: '1',
    declarationNumber: 'CUS-001',
    orderId: '1',
    status: 'APPROVED',
    declarationDate: new Date('2026-08-16'),
    items: [],
    totalDeclaredValue: 150000,
    currency: 'USD',
    declaredBy: 'john.doe',
    approvedBy: 'customs.officer',
    approvedDate: new Date('2026-08-17'),
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '2',
    declarationNumber: 'CUS-002',
    orderId: '2',
    status: 'SUBMITTED',
    declarationDate: new Date('2026-08-19'),
    items: [],
    totalDeclaredValue: 85000,
    currency: 'USD',
    declaredBy: 'jane.smith',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

export default function CustomsPage() {
  const [customs, setCustoms] = useState<CustomsDeclaration[]>(mockCustoms);
  const { page, limit, goToPage, changeLimit } = usePagination();
  const { filters, updateFilter, clearFilters, hasActiveFilters } = useFilters();

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      DRAFT: 'gray',
      SUBMITTED: 'yellow',
      APPROVED: 'green',
      REJECTED: 'red',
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
          <span>Customs</span>
        </div>
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Customs Declarations</h1>
            <p className="text-gray-600">Manage customs declarations and clearances</p>
          </div>
          <Button>
            <Plus className="w-4 h-4 mr-1" />
            New Declaration
          </Button>
        </div>
      </div>

      <TableFilters
        onSearch={(query) => updateFilter('search', query)}
        filters={[
          {
            key: 'status',
            label: 'Status',
            type: 'select',
            options: [
              { label: 'DRAFT', value: 'DRAFT' },
              { label: 'SUBMITTED', value: 'SUBMITTED' },
              { label: 'APPROVED', value: 'APPROVED' },
              { label: 'REJECTED', value: 'REJECTED' },
              { label: 'CLEARED', value: 'CLEARED' },
            ],
          },
        ]}
        hasActiveFilters={hasActiveFilters}
        onClearFilters={clearFilters}
      />

      {customs.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <p className="text-gray-600">No customs declarations yet</p>
        </div>
      ) : (
        <>
          <div className="overflow-x-auto bg-white rounded-lg shadow">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Declaration #</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Order ID</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Declared Value</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Date</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Action</th>
                </tr>
              </thead>
              <tbody>
                {customs.map(c => (
                  <tr key={c.id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">{c.declarationNumber}</td>
                    <td className="px-4 py-3 text-gray-600">{c.orderId}</td>
                    <td className="px-4 py-3 font-medium">${c.totalDeclaredValue.toLocaleString()}</td>
                    <td className="px-4 py-3 text-gray-600">{new Date(c.declarationDate).toLocaleDateString()}</td>
                    <td className="px-4 py-3">
                      <Badge variant={getStatusColor(c.status)} label={c.status} />
                    </td>
                    <td className="px-4 py-3">
                      <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                        <Eye className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <TablePagination
            page={page}
            limit={limit}
            total={customs.length}
            onPageChange={goToPage}
            onLimitChange={changeLimit}
          />
        </>
      )}
    </div>
  );
}
