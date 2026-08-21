'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { usePagination } from '@/hooks/use-pagination';
import { TablePagination } from '@/components/tables/table-pagination';
import { Supplier } from '@/types/logistics';
import { ChevronRight, Plus, Eye } from 'lucide-react';

const mockSuppliers: Supplier[] = [
  { id: '1', supplierCode: 'SUP-001', name: 'Global Traders Inc', email: 'contact@globaltraders.com', phone: '+86-10-1234-5678', address: '123 Trade St', city: 'Shanghai', state: 'Shanghai', postalCode: '200000', country: 'China', contactPerson: 'John Chen', paymentTerms: 'NET 30', status: 'ACTIVE', rating: 4.5, createdAt: new Date(), updatedAt: new Date() },
  { id: '2', supplierCode: 'SUP-002', name: 'Tech Solutions Ltd', email: 'info@techsol.hk', phone: '+852-2123-4567', address: '456 Tech Ave', city: 'Hong Kong', state: 'Hong Kong', postalCode: '999999', country: 'Hong Kong', contactPerson: 'Sarah Wong', paymentTerms: 'NET 45', status: 'ACTIVE', rating: 4.2, createdAt: new Date(), updatedAt: new Date() },
];

export default function SuppliersPage() {
  const [suppliers] = useState<Supplier[]>(mockSuppliers);
  const { page, limit, goToPage, changeLimit } = usePagination();

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
          <span>Commercial</span>
          <ChevronRight className="w-4 h-4" />
          <span>Suppliers</span>
        </div>
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Suppliers</h1>
            <p className="text-gray-600">Manage supplier information and relationships</p>
          </div>
          <Button>
            <Plus className="w-4 h-4 mr-1" />
            New Supplier
          </Button>
        </div>
      </div>

      {suppliers.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg"><p className="text-gray-600">No suppliers yet</p></div>
      ) : (
        <>
          <div className="overflow-x-auto bg-white rounded-lg shadow">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Supplier Code</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Name</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Contact</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Country</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Rating</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Action</th>
                </tr>
              </thead>
              <tbody>
                {suppliers.map(s => (
                  <tr key={s.id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium">{s.supplierCode}</td>
                    <td className="px-4 py-3 text-gray-900">{s.name}</td>
                    <td className="px-4 py-3 text-gray-600">{s.contactPerson}</td>
                    <td className="px-4 py-3 text-gray-600">{s.country}</td>
                    <td className="px-4 py-3 font-medium">⭐ {s.rating || 'N/A'}</td>
                    <td className="px-4 py-3"><Badge variant="green" label={s.status} /></td>
                    <td className="px-4 py-3"><button className="text-blue-600"><Eye className="w-4 h-4" /></button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <TablePagination page={page} limit={limit} total={suppliers.length} onPageChange={goToPage} onLimitChange={changeLimit} />
        </>
      )}
    </div>
  );
}
