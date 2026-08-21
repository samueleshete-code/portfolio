'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { LoadingSpinner } from '@/components/ui/loading-spinner';
import { usePagination } from '@/hooks/use-pagination';
import { useFilters } from '@/hooks/use-filters';
import { TableFilters } from '@/components/tables/table-filters';
import { TablePagination } from '@/components/tables/table-pagination';
import { ProformaInvoice } from '@/types/logistics';
import { ChevronRight, Plus, Eye } from 'lucide-react';

const mockProformas: ProformaInvoice[] = [
  {
    id: '1',
    invoiceNumber: 'PF-001',
    orderId: '1',
    supplierId: 'SUP-001',
    supplierName: 'Global Traders Inc',
    invoiceDate: new Date('2026-08-15'),
    dueDate: new Date('2026-09-15'),
    totalAmount: 75000,
    currency: 'USD',
    status: 'ISSUED',
    items: [
      { id: '1', invoiceId: '1', description: 'Laptops', quantity: 50, unit: 'pieces', unitPrice: 1500, totalPrice: 75000 },
    ],
    terms: 'Payment within 30 days',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '2',
    invoiceNumber: 'PF-002',
    orderId: '2',
    supplierId: 'SUP-002',
    supplierName: 'Tech Solutions Ltd',
    invoiceDate: new Date('2026-08-18'),
    dueDate: new Date('2026-09-18'),
    totalAmount: 85000,
    currency: 'USD',
    status: 'ACCEPTED',
    items: [],
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

export default function ProformaPage() {
  const [proformas, setProformas] = useState<ProformaInvoice[]>(mockProformas);
  const [loading, setLoading] = useState(false);
  const { page, limit, goToPage, changeLimit, setTotalRecords } = usePagination();
  const { filters, updateFilter, clearFilters, hasActiveFilters } = useFilters();

  useEffect(() => {
    setTotalRecords(proformas.length);
  }, [proformas]);

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      DRAFT: 'gray',
      ISSUED: 'blue',
      ACCEPTED: 'green',
      REJECTED: 'red',
    };
    return colors[status] || 'gray';
  };

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
          <span>Commercial</span>
          <ChevronRight className="w-4 h-4" />
          <span>Proforma Invoices</span>
        </div>
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Proforma Invoices</h1>
            <p className="text-gray-600">Manage supplier proforma invoices</p>
          </div>
          <Button>
            <Plus className="w-4 h-4 mr-1" />
            New Invoice
          </Button>
        </div>
      </div>

      <TableFilters
        onSearch={(query) => updateFilter('search', query)}
        onFilterChange={(key, value) => updateFilter(key, value)}
        filters={[
          {
            key: 'status',
            label: 'Status',
            type: 'select',
            options: [
              { label: 'DRAFT', value: 'DRAFT' },
              { label: 'ISSUED', value: 'ISSUED' },
              { label: 'ACCEPTED', value: 'ACCEPTED' },
              { label: 'REJECTED', value: 'REJECTED' },
            ],
          },
        ]}
        hasActiveFilters={hasActiveFilters}
        onClearFilters={clearFilters}
      />

      {proformas.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <p className="text-gray-600 mb-4">No proforma invoices yet</p>
        </div>
      ) : (
        <>
          <div className="overflow-x-auto bg-white rounded-lg shadow">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Invoice #</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Supplier</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Amount</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Date</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Action</th>
                </tr>
              </thead>
              <tbody>
                {proformas.map(proforma => (
                  <tr key={proforma.id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">{proforma.invoiceNumber}</td>
                    <td className="px-4 py-3 text-gray-600">{proforma.supplierName}</td>
                    <td className="px-4 py-3 font-medium">${proforma.totalAmount.toLocaleString()}</td>
                    <td className="px-4 py-3 text-gray-600">{new Date(proforma.invoiceDate).toLocaleDateString()}</td>
                    <td className="px-4 py-3">
                      <Badge variant={getStatusColor(proforma.status)} label={proforma.status} />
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
            total={proformas.length}
            onPageChange={goToPage}
            onLimitChange={changeLimit}
          />
        </>
      )}
    </div>
  );
}
