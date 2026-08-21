'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { usePagination } from '@/hooks/use-pagination';
import { TablePagination } from '@/components/tables/table-pagination';
import { Insurance } from '@/types/logistics';
import { ChevronRight, Plus, Eye } from 'lucide-react';

const mockInsurance: Insurance[] = [
  { id: '1', insuranceNumber: 'INS-001', orderId: '1', policyNumber: 'POL-001', insuranceCompany: 'Global Insurance', coverageType: 'All Risk', premium: 5000, currency: 'USD', startDate: new Date('2026-08-15'), endDate: new Date('2026-09-15'), status: 'ACTIVE', coverageAmount: 150000, createdAt: new Date(), updatedAt: new Date() },
  { id: '2', insuranceNumber: 'INS-002', orderId: '2', policyNumber: 'POL-002', insuranceCompany: 'Safe Cover Ltd', coverageType: 'Standard', premium: 3000, currency: 'USD', startDate: new Date('2026-08-18'), endDate: new Date('2026-09-18'), status: 'ACTIVE', coverageAmount: 85000, createdAt: new Date(), updatedAt: new Date() },
];

export default function InsurancePage() {
  const [insurance] = useState<Insurance[]>(mockInsurance);
  const { page, limit, goToPage, changeLimit } = usePagination();

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
          <span>Commercial</span>
          <ChevronRight className="w-4 h-4" />
          <span>Insurance</span>
        </div>
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Insurance Management</h1>
            <p className="text-gray-600">Manage shipment insurance policies</p>
          </div>
          <Button>
            <Plus className="w-4 h-4 mr-1" />
            New Policy
          </Button>
        </div>
      </div>

      {insurance.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg"><p className="text-gray-600">No insurance policies yet</p></div>
      ) : (
        <>
          <div className="overflow-x-auto bg-white rounded-lg shadow">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Insurance #</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Company</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Premium</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Coverage</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Action</th>
                </tr>
              </thead>
              <tbody>
                {insurance.map(i => (
                  <tr key={i.id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium">{i.insuranceNumber}</td>
                    <td className="px-4 py-3 text-gray-600">{i.insuranceCompany}</td>
                    <td className="px-4 py-3 font-medium">${i.premium.toLocaleString()}</td>
                    <td className="px-4 py-3 text-gray-600">${i.coverageAmount.toLocaleString()}</td>
                    <td className="px-4 py-3"><Badge variant="green" label={i.status} /></td>
                    <td className="px-4 py-3"><button className="text-blue-600"><Eye className="w-4 h-4" /></button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <TablePagination page={page} limit={limit} total={insurance.length} onPageChange={goToPage} onLimitChange={changeLimit} />
        </>
      )}
    </div>
  );
}
