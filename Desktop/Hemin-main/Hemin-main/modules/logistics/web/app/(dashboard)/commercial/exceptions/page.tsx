'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { usePagination } from '@/hooks/use-pagination';
import { TablePagination } from '@/components/tables/table-pagination';
import { CommercialException } from '@/types/logistics';
import { ChevronRight, Plus, Eye } from 'lucide-react';

const mockExceptions: CommercialException[] = [
  { id: '1', exceptionNumber: 'EXC-001', orderId: 'ORD-001', type: 'DELAY', severity: 'HIGH', status: 'INVESTIGATING', description: 'Shipment delayed due to customs clearance', resolution: '', createdAt: new Date('2026-08-15'), updatedAt: new Date('2026-08-20') },
  { id: '2', exceptionNumber: 'EXC-002', orderId: 'ORD-002', type: 'QUALITY_ISSUE', severity: 'CRITICAL', status: 'OPEN', description: 'Damaged goods received at warehouse', resolution: '', createdAt: new Date('2026-08-18'), updatedAt: new Date('2026-08-18') },
];

export default function ExceptionsPage() {
  const [exceptions] = useState<CommercialException[]>(mockExceptions);
  const { page, limit, goToPage, changeLimit } = usePagination();

  const getSeverityColor = (severity: string) => {
    const colors: Record<string, string> = {
      LOW: 'yellow',
      MEDIUM: 'orange',
      HIGH: 'red',
      CRITICAL: 'red',
    };
    return colors[severity] || 'gray';
  };

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      OPEN: 'red',
      INVESTIGATING: 'yellow',
      RESOLVED: 'green',
      CLOSED: 'gray',
    };
    return colors[status] || 'gray';
  };

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
          <span>Commercial</span>
          <ChevronRight className="w-4 h-4" />
          <span>Exceptions</span>
        </div>
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Exceptions & Issues</h1>
            <p className="text-gray-600">Track and resolve operational issues</p>
          </div>
          <Button>
            <Plus className="w-4 h-4 mr-1" />
            New Exception
          </Button>
        </div>
      </div>

      {exceptions.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg"><p className="text-gray-600">No exceptions yet</p></div>
      ) : (
        <>
          <div className="overflow-x-auto bg-white rounded-lg shadow">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Exception #</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Order ID</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Type</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Severity</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Description</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Action</th>
                </tr>
              </thead>
              <tbody>
                {exceptions.map(exc => (
                  <tr key={exc.id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium">{exc.exceptionNumber}</td>
                    <td className="px-4 py-3 text-gray-600">{exc.orderId}</td>
                    <td className="px-4 py-3 text-gray-600">{exc.type}</td>
                    <td className="px-4 py-3"><Badge variant={getSeverityColor(exc.severity)} label={exc.severity} /></td>
                    <td className="px-4 py-3"><Badge variant={getStatusColor(exc.status)} label={exc.status} /></td>
                    <td className="px-4 py-3 text-gray-600 text-sm">{exc.description.substring(0, 30)}...</td>
                    <td className="px-4 py-3"><button className="text-blue-600"><Eye className="w-4 h-4" /></button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <TablePagination page={page} limit={limit} total={exceptions.length} onPageChange={goToPage} onLimitChange={changeLimit} />
        </>
      )}
    </div>
  );
}
